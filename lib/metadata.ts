import type { Metadata } from 'next';

export const siteUrl = new URL(process.env.SITE_URL || 'http://localhost:3000');
export const isPublic = Boolean(process.env.SITE_URL) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
export const description = 'Movigo’s cybersecurity portfolio. Explore practical projects in network defense, cloud infrastructure, and security awareness.';

export function pageMetadata(title: string, path: string, summary = description): Metadata {
  const socialTitle = path === '/' ? title : `${title} | MOVIGO`;
  return {
    title,
    description: summary,
    alternates: {canonical: path},
    openGraph: {type: 'website', title: socialTitle, description: summary, url: path, siteName: 'MOVIGO'},
    twitter: {card: 'summary', title: socialTitle, description: summary},
  };
}
