import Link from 'next/link';
import { ArrowUpRight, Cloud, Download, FileText, Github, Linkedin, Mail, Network, ShieldCheck } from 'lucide-react';
import { profile, type Project } from '@/data/portfolio';

export function PageIntro({label, title, description}: {label: string; title: string; description: string}) {
  return <div className="page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1><p>{description}</p></div>;
}

export function ProjectCard({project}: {project: Project}) {
  const Icon = {network: Network, cloud: Cloud, awareness: ShieldCheck}[project.visual];
  return <article className="project-card">
    <div className={`project-visual ${project.visual}`} aria-hidden="true"><div className="project-orbit"/><Icon size={42} strokeWidth={1.25}/></div>
    <div className="project-body"><p className="eyebrow">{project.category}</p>
      <h3><Link href={`/projects/${project.slug}`}>{project.title}<ArrowUpRight size={17}/></Link></h3>
      <p>{project.summary}</p>
      {project.stack.length > 0 && <ul className="tags">{project.stack.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul>}
    </div>
  </article>;
}

export const socials = [
  {title: 'GitHub', icon: Github, href: profile.github},
  {title: 'LinkedIn', icon: Linkedin, href: profile.linkedin},
  {title: 'Email', icon: Mail, href: profile.email ? `mailto:${profile.email}` : ''},
];

export function ResumeLink() {
  return profile.resume
    ? <a className="button secondary" href={profile.resume} download><Download size={17}/> Download resume</a>
    : <Link className="button secondary" href="/about#resume"><FileText size={17}/> View resume</Link>;
}
