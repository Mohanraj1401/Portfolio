import Link from 'next/link';
import { headers } from 'next/headers';
import { ArrowRight, Crosshair, Cloud, Network, ShieldCheck } from 'lucide-react';
import { GlobePanel } from '@/components/globe-loader';
import { ProjectCard, ResumeLink, socials } from '@/components/content';
import { profile, projects } from '@/data/portfolio';
import { pageMetadata, siteUrl } from '@/lib/metadata';

export const metadata = pageMetadata('MOVIGO — Cybersecurity Portfolio', '/');

const focus = [
  {title: 'Security Operations', detail: 'Monitoring & incident triage', icon: ShieldCheck},
  {title: 'Network Defense', detail: 'Traffic analysis & IDS / IPS', icon: Network},
  {title: 'Cloud Security', detail: 'AWS infrastructure & IAM', icon: Cloud},
];

export default async function Home() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const jsonLd = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'Person', name: profile.name, url: siteUrl.href, description: profile.intro},
    {'@type': 'WebSite', name: 'MOVIGO', url: siteUrl.href},
  ]};
  return <>
    <script type="application/ld+json" nonce={nonce}>{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow hero-label"><Crosshair size={15}/> CYBERSECURITY PORTFOLIO</p>
        <p className="hero-name">Hi, I’m Movigo.</p>
        <h1>Securing digital assets.<br/><span>Building intelligent<br className="desktop-break"/> solutions.</span></h1>
        <p className="typing" aria-label={profile.headline}><span>{profile.headline}</span></p>
        <p className="hero-description">{profile.intro}</p>
        <div className="actions"><Link href="/projects" className="button primary">Explore projects <ArrowRight size={17}/></Link><ResumeLink/></div>
        <ul className="socials" aria-label="Social and contact links">{socials.map(({title, icon: Icon, href}) =>
          <li key={title}>{href ? <a title={title} aria-label={title} href={href}><Icon size={18}/></a> : <Link title={`${title} availability`} aria-label={`${title} availability`} href="/contact"><Icon size={18}/></Link>}</li>
        )}</ul>
      </div>
      <GlobePanel/>
    </section>
    <div className="wrap"><section className="focus-strip" aria-label="Technical focus">{focus.map(({title, detail, icon: Icon}) =>
      <div className="focus-item" key={title}><span className="focus-icon"><Icon size={21}/></span><div><h2>{title}</h2><p>{detail}</p></div></div>
    )}</section></div>
    <section className="wrap featured">
      <div className="section-top"><div><p className="eyebrow">PROJECT SHOWCASE</p><h2>Featured projects</h2></div><Link href="/projects" className="text-link">All projects <ArrowRight size={17}/></Link></div>
      <div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
    </section>
  </>;
}
