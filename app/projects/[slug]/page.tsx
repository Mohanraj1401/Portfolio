import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/content';
import { projects } from '@/data/portfolio';
import { pageMetadata } from '@/lib/metadata';

type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, `/projects/${slug}`, project.summary);
}
export default async function ProjectPage({params}: Props) {
  const {slug} = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <article className="wrap interior">
    <Link href="/projects" className="text-link back"><ArrowLeft size={16}/> All projects</Link>
    <PageIntro label={project.category} title={project.title} description={project.summary}/>
    <div className="detail-grid">
      <section className="panel"><h2>Technology stack</h2>{project.stack.length ? <ul className="tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul> : <p className="placeholder">Technology stack pending confirmation.</p>}</section>
      <section className="panel"><h2>Project links</h2><p>{project.repository ? <a className="text-link" href={project.repository}>GitHub repository</a> : 'Repository URL pending.'}</p><p>{project.demo ? <a className="text-link" href={project.demo}>Live demo</a> : 'Demo URL pending.'}</p></section>
      {project.detailLabels.map(label => <section className="panel" key={label}><h2>{label}</h2><p className={project.details?.[label] ? '' : 'placeholder'}>{project.details?.[label] ?? 'Details pending confirmation.'}</p></section>)}
      <section className="panel"><h2>Screenshots</h2>{project.screenshots?.length ? project.screenshots.map(({src, alt}) =>
        <Image key={src} src={src} alt={alt} width={960} height={540} sizes="(max-width: 720px) 100vw, 50vw"/>
      ) : <p className="placeholder">Project screenshots pending.</p>}</section>
    </div>
  </article>;
}
