import type { MetadataRoute } from 'next';
import { isPublic, siteUrl } from '@/lib/metadata';
export default function robots(): MetadataRoute.Robots {
  return isPublic
    ? {rules: {userAgent: '*', allow: '/', disallow: '/api/'}, sitemap: new URL('/sitemap.xml', siteUrl).href}
    : {rules: {userAgent: '*', disallow: '/'}};
}
