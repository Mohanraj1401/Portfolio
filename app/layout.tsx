import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Analytics } from '@vercel/analytics/react';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import { Header, Footer } from '@/components/shell';
import { AssistantWidget } from '@/components/assistant';
import { description, isPublic, siteUrl } from '@/lib/metadata';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: 'MOVIGO — Cybersecurity Portfolio', template: '%s | MOVIGO' },
  description, robots: {index: isPublic, follow: isPublic},
};

export default async function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  await headers();
  return <html lang="en"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/><main id="main" tabIndex={-1}>{children}</main><Footer/><AssistantWidget/>
    {process.env.ENABLE_ANALYTICS === 'true' && process.env.VERCEL_ENV === 'production' && <Analytics/>}
  </body></html>;
}
