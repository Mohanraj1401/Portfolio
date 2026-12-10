'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Crosshair } from 'lucide-react';

const Globe = dynamic(() => import('./globe'), {ssr: false});

export function GlobePanel() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let webgl = false;
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      webgl = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { /* The static illustration remains visible. */ }
    const sync = () => setAllowed(webgl && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(panel.current!);
    sync();
    motion.addEventListener('change', sync);
    return () => { observer.disconnect(); motion.removeEventListener('change', sync); };
  }, []);

  return <div className="globe-panel" aria-hidden="true" ref={panel}>
    <span className="hud-label"><Crosshair size={14}/> GLOBAL NETWORK</span>
    <span className="hud-decoration hud-tl"/><span className="hud-decoration hud-tr"/><span className="hud-decoration hud-bl"/><span className="hud-decoration hud-br"/>
    <div className="globe-grid"/><div className="orbit ocean-orbit"/><div className="orbit wide-orbit"/>
    <div className={ready && allowed ? 'static-globe hidden-globe' : 'static-globe'}><i/><i/><i/></div>
    {allowed && (visible || ready) && <Globe active={visible} onReady={setReady}/>}
    <div className="hud-bottom"><span>NETWORK TOPOLOGY</span><span><i/> VISUALIZATION</span></div>
  </div>;
}
