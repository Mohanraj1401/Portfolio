import { PageIntro, ProjectCard } from '@/components/content';
import { projects } from '@/data/portfolio';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Projects', '/projects');

export default function Projects() {
  return <section className="wrap interior"><PageIntro label="PROJECT SHOWCASE" title="Projects" description="Practical work across network security, cloud infrastructure, and security awareness."/>
    <div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
  </section>;
}
