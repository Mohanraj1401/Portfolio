import { PageIntro, socials } from '@/components/content';
import { ContactForm } from '@/components/contact-form';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Contact', '/contact', 'Get in touch with Movigo about cybersecurity, SOC, networking, and cloud security opportunities.');

export default function Contact() {
  return <section className="wrap interior">
    <PageIntro label="GET IN TOUCH" title="Contact Movigo" description="Reach out about early-career opportunities, project discussions, or technical interviews."/>
    <div className="contact-grid"><section className="panel"><h2>Send a message</h2><ContactForm/></section>
      <aside className="panel"><h2>Contact links</h2><ul className="contact-links">{socials.map(({title, icon: Icon, href}) =>
        <li key={title}><Icon size={20}/>{href ? <a href={href} className="text-link">{title}</a> : <span>{title}<small>Pending</small></span>}</li>)}</ul></aside>
    </div>
  </section>;
}
