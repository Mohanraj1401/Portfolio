import Link from 'next/link';
import { PageIntro } from '@/components/content';
export default function NotFound() {
  return <section className="wrap interior"><PageIntro label="404" title="Page not found" description="This address doesn’t point to a portfolio page."/><Link className="button primary" href="/">Return home</Link></section>;
}
