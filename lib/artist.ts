import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ArtistConfig, Language, Release } from './artist-types';
import site from '@/site.json';

export const artistIds = ['samir-leyla', 'korney-yeva', 'john-jenna', 'eren-neva', 'sahin-sara', 'edgar', 'bestguys-h2o', 'timur'] as const;
const selected = process.env.ARTIST_ID || site.artistId;
if (!(artistIds as readonly string[]).includes(selected)) throw new Error(`Unknown ARTIST_ID: ${selected}`);
export const artistId = selected;
const directory = join(process.cwd(), 'artists', artistId);
export const artist: ArtistConfig = JSON.parse(readFileSync(join(directory, 'artist.json'), 'utf8'));
export const releases: Release[] = JSON.parse(readFileSync(join(directory, 'songs.json'), 'utf8'));
export const latestRelease: Release | undefined = releases.find(r => !r.upcoming);
// Preview builds never inherit the production site's canonical URL or indexing.
export const isPublished = process.env.PUBLISH_SITE === 'true' && artist.publicationApproved &&
  Boolean(artist.siteUrl) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
export function isLanguage(lang: string): lang is Language {
  return (artist.languages as string[]).includes(lang);
}
