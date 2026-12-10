'use client';

import { Cloud, Code2, Monitor, Network, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { categories } from '@/data/portfolio';

type Category = keyof typeof categories;
const icons = {Cybersecurity: ShieldCheck, Networking: Network, Cloud, Programming: Code2, 'Operating Systems': Monitor};

export function SkillExplorer() {
  const [current, setCurrent] = useState<Category>('Cybersecurity');
  const reduce = useReducedMotion();
  const Icon = icons[current];
  return <>
    <div className="filters" role="group" aria-label="Skill categories">
      {(Object.keys(categories) as Category[]).map(category => {
        const CategoryIcon = icons[category];
        return <button className="filter" key={category} aria-pressed={current === category} onClick={() => setCurrent(category)}><CategoryIcon size={17}/>{category}</button>;
      })}
    </div>
    <p className="sr-only" role="status">Showing {current} skills</p>
    <div className="skill-grid">
      {Object.entries(categories[current]).map(([title, example]) =>
        <motion.article key={title} initial={reduce || current === 'Cybersecurity' ? false : {opacity: 0, y: 7}} animate={{opacity: 1, y: 0}} className="panel skill-card">
          <span className="focus-icon"><Icon size={20}/></span><h2>{title}</h2><p>{example}</p>
        </motion.article>)}
    </div>
  </>;
}
