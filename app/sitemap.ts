import type { MetadataRoute } from 'next';
import { navigation, projects } from '@/data/portfolio';
import { isPublic, siteUrl } from '@/lib/metadata';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublic) return [];
  return [...navigation.map(([, path]) => path), ...projects.map(({slug}) => `/projects/${slug}`)]
    .map(path => ({url: new URL(path, siteUrl).href}));
}
