import { PageIntro } from '@/components/content';
import { SkillExplorer } from '@/components/skills';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Technical skills', '/skills', 'Explore Movigo’s cybersecurity, networking, cloud, programming, and operating system skills.');

export default function Skills() {
  return <section className="wrap interior"><PageIntro label="TOOLKIT" title="Technical skills" description="Explore the tools and concepts I use in cybersecurity, networking, and cloud projects."/><SkillExplorer/></section>;
}
