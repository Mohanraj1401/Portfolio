import Image from 'next/image';
import { Award } from 'lucide-react';
import { PageIntro } from '@/components/content';
import { certifications } from '@/data/portfolio';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Certifications', '/certifications');

export default function Certifications() {
  return <section className="wrap interior"><PageIntro label="CREDENTIALS" title="Certifications" description="Verified certifications and technical achievements."/>
    {certifications.length ? <div className="skill-grid">{certifications.map(item => <article className="panel" key={item.title}>
      {item.image && <Image src={item.image} alt={`${item.title} certificate`} width={640} height={420} sizes="(max-width: 720px) 100vw, 33vw"/>}
      <h2>{item.title}</h2><p>{item.issuer} · {item.date}</p>{item.id && <p>Credential ID {item.id}</p>}
      {item.url && <a href={item.url} className="text-link">Verify credential</a>}
    </article>)}</div> : <div className="panel empty"><Award size={28}/><h2>Credentials pending</h2><p>Verified certificates and achievements will appear here when supplied.</p></div>}
  </section>;
}
