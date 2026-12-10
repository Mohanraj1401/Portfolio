import { GraduationCap } from 'lucide-react';
import { PageIntro, ResumeLink } from '@/components/content';
import { profile } from '@/data/portfolio';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('About', '/about', profile.intro);

export default function About() {
  return <section className="wrap interior">
    <PageIntro label="PROFILE" title="About Movigo" description={profile.intro}/>
    <div className="detail-grid">
      <section className="panel"><h2>Education</h2><ol className="timeline">
        <li><GraduationCap size={22}/><div><p className="eyebrow">{profile.period} · {profile.status}</p>
          <h3>{profile.degree}</h3><p>Specialization in {profile.specialization}</p><p>{profile.institution}</p></div></li>
      </ol></section>
      <section className="panel"><h2>What I’m working on</h2><p>I use Python and practical projects to explore network security, security monitoring, and cloud technologies. I’m interested in early-career cybersecurity, SOC analyst, networking, and cloud security roles.</p></section>
      <section className="panel" id="resume"><h2>Resume</h2>{profile.resume ? <ResumeLink/> : <p className="placeholder">Resume PDF pending.</p>}</section>
    </div>
  </section>;
}
