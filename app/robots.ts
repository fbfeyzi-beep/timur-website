import type { MetadataRoute } from 'next';
import { artist, isPublished } from '@/lib/artist';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return isPublished ? { rules: { userAgent: '*', allow: '/' }, sitemap: artist.siteUrl + '/sitemap.xml' } : { rules: { userAgent: '*', disallow: '/' } };
}
