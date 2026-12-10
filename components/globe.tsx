'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { Component, useEffect, useRef, type ReactNode } from 'react';
import { AdditiveBlending, Color, Group, Vector3 } from 'three';

const radius = 1.36;
const phi = Math.PI * (3 - Math.sqrt(5));
const dotPositions = new Float32Array(Array.from({length: 2300}, (_, index) => {
  const y = 1 - 2 * index / 2299;
  const circle = Math.sqrt(1 - y * y);
  return [Math.cos(index * phi) * circle * radius, y * radius, Math.sin(index * phi) * circle * radius];
}).flat());
const stars = new Float32Array(Array.from({length: 160}, (_, i) => [
  Math.sin(i * 94.7) * 3.1, Math.cos(i * 71.2) * 2, Math.sin(i * 32.9) * 1.5,
]).flat());
function location(lat: number, lon: number, r = radius) {
  const a = lat * Math.PI / 180;
  const b = lon * Math.PI / 180;
  return new Vector3(r * Math.cos(a) * Math.cos(b), r * Math.sin(a), r * Math.cos(a) * Math.sin(b));
}
const nodes = [[40, 115], [10, 56], [49, 31], [-26, 60], [-15, 139], [21, 173], [52, 166]]
  .map(([lat, lon]) => location(lat, lon));
const arcs = [[0, 1], [0, 2], [1, 3], [1, 4], [4, 5], [5, 6], [2, 6]].map(([a, b]) =>
  Array.from({length: 34}, (_, i) => {
    const t = i / 33;
    return nodes[a].clone().lerp(nodes[b], t).normalize().multiplyScalar(radius + Math.sin(t * Math.PI) * .29);
  }));
const meridians = Array.from({length: 12}, (_, i) =>
  Array.from({length: 49}, (_, j) => location(j * 3.75 - 90, i * 30)));
const parallels = [-65, -45, -23, 0, 23, 45, 65].map(lat =>
  Array.from({length: 73}, (_, i) => location(lat, i * 5)));

function Network({onReady}: {onReady: (value: boolean) => void}) {
  const group = useRef<Group>(null);
  const ready = useRef(false);
  useFrame(({pointer}, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady(true);
    }
    if (!group.current) return;
    group.current.rotation.y += Math.min(delta, .04) * .105;
    group.current.rotation.x += (pointer.y * .22 - .12 - group.current.rotation.x) * .04;
    group.current.rotation.z += (pointer.x * .09 + .18 - group.current.rotation.z) * .04;
  });

  return <>
    <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars, 3]}/></bufferGeometry><pointsMaterial color="#32dfff" size={.012} transparent opacity={.5}/></points>
    <group ref={group}>
      <mesh><sphereGeometry args={[radius * .996, 36, 24]}/><meshBasicMaterial color="#06212f"/></mesh>
      <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[dotPositions, 3]}/></bufferGeometry><pointsMaterial color="#48dff2" size={.016} transparent opacity={.67} blending={AdditiveBlending}/></points>
      {[...meridians, ...parallels].map((line, i) => <Line key={i} points={line} color="#1593b0" lineWidth={.65} transparent opacity={.46}/>)}
      {arcs.map((arc, i) => <Line key={i} points={arc} color={i % 3 ? '#62f1ff' : '#57ffd4'} lineWidth={1.6}/>)}
      {nodes.map((node, i) => <mesh key={i} position={node}><sphereGeometry args={[.032, 10, 8]}/><meshBasicMaterial color={new Color('#9cfff0')}/></mesh>)}
    </group>
  </>;
}

class CanvasBoundary extends Component<{ children: ReactNode; onReady: (value: boolean) => void }, { failed: boolean }> {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  componentDidCatch() { this.props.onReady(false); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Globe({active, onReady}: {active: boolean; onReady: (value: boolean) => void}) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const current = container.current;
    const lost = () => onReady(false);
    current?.addEventListener('webglcontextlost', lost, true);
    return () => current?.removeEventListener('webglcontextlost', lost, true);
  }, [onReady]);
  return <div ref={container} className="globe-canvas"><CanvasBoundary onReady={onReady}>
    <Canvas dpr={[1, 1.35]} camera={{position: [0, 0, 5.25], fov: 43}} frameloop={active ? 'always' : 'never'} gl={{alpha: true, antialias: true, powerPreference: 'low-power'}}>
      <Network onReady={onReady}/>
    </Canvas>
  </CanvasBoundary></div>;
}
