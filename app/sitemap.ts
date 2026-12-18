import type { MetadataRoute } from 'next';
import { artist, isPublished } from '@/lib/artist';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublished) return [];
  const languages = Object.fromEntries(artist.languages.map(lang => [lang, artist.siteUrl + '/' + lang]));
  return artist.languages.map(lang => ({ url: artist.siteUrl + '/' + lang, alternates: { languages } }));
}
