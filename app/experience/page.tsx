import { BriefcaseBusiness } from 'lucide-react';
import { PageIntro } from '@/components/content';
import { internship } from '@/data/portfolio';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Experience', '/experience', 'Movigo’s cybersecurity internship at ShadowFox.');

export default function Experience() {
  return <section className="wrap interior"><PageIntro label="CAREER TIMELINE" title="Experience" description="My early-career experience in cybersecurity."/>
    <section className="panel"><h2>Internship</h2><ol className="timeline"><li><BriefcaseBusiness size={21}/><div>
      <p className="eyebrow">{internship.period}</p><h3>{internship.role}</h3><p>{internship.employer}</p>
      {internship.responsibilities.length > 0 && <ul>{internship.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>}
    </div></li></ol></section>
  </section>;
}
