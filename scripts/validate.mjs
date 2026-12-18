import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const { loadEnvConfig } = createRequire(import.meta.url)('@next/env');
loadEnvConfig(process.cwd());

export const ids = ['samir-leyla','korney-yeva','john-jenna','eren-neva','sahin-sara','edgar','bestguys-h2o','timur'];
const locales = ['az','en','tr','uk','ru'];
const hosts = { youtube:['youtube.com','www.youtube.com','youtu.be'], instagram:['instagram.com','www.instagram.com'], tiktok:['tiktok.com','www.tiktok.com'], spotify:['open.spotify.com'] };
function httpsUrl(value, allowedHosts) {
  try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password && (!allowedHosts || allowedHosts.includes(u.hostname)); } catch { return false; }
}
function publicImage(value) { return typeof value === 'string' && /^\/images\/[a-zA-Z0-9_/.\-]+$/.test(value) && !value.split('/').includes('..'); }

export function validateArtist(artist, songs, {strict=false, root=process.cwd(), checkFiles=true}={}) {
  const errors=[], missing=[], pendingContent=[];
  const requireText = (value, label) => { if(typeof value !== 'string' || !value.trim()) errors.push(label + ' is required'); };
  requireText(artist.name, 'name');
  if (!ids.includes(artist.id)) errors.push('Unknown artist id');
  if (!['music','video'].includes(artist.kind)) errors.push('Invalid kind');
  if (!/^[A-Z]{1,4}$/.test(artist.monogram)) errors.push('Invalid monogram');
  if (typeof artist.publicationApproved !== 'boolean') errors.push('publicationApproved must be boolean');
  if (!Array.isArray(artist.members) || !artist.members.length || artist.members.some(m=> !m.id || !m.name)) errors.push('Members are required');
  if (new Set((artist.members || []).map(m=>m.id)).size !== artist.members?.length) errors.push('Duplicate member id');
  if (!Array.isArray(artist.languages) || !artist.languages.length || artist.languages.some(l=>!locales.includes(l))) errors.push('Invalid languages');
  if (!artist.languages?.includes(artist.defaultLanguage)) errors.push('Default language must be enabled');
  if (new Set(artist.languages).size !== artist.languages?.length) errors.push('Duplicate language');
  for (const lang of artist.languages || []) {
    requireText(artist.copy?.[lang]?.description, lang + ' description');
    for (const field of ['tagline','biography']) if(typeof artist.copy?.[lang]?.[field] !== 'string') errors.push(lang + ' ' + field + ' must be text');
    if (!artist.copy?.[lang]?.biography?.trim()) pendingContent.push(lang + ': biyografi (isteğe bağlı)');
  }
  for(const field of ['background','text','muted','accent']) if(!/^#[a-fA-F0-9]{6}$/.test(artist.theme?.[field])) errors.push('Invalid theme ' + field);
  if (!artist.siteUrl) missing.push('site adresi');
  else if (!httpsUrl(artist.siteUrl) || new URL(artist.siteUrl).pathname !== '/' || new URL(artist.siteUrl).search || new URL(artist.siteUrl).hash) errors.push('siteUrl must be a clean HTTPS origin');
  const image = (src, label, remote=false) => {
    const allowedRemote = remote && httpsUrl(src,['i.ytimg.com']);
    if (!publicImage(src) && !allowedRemote) errors.push('Invalid ' + label);
    else if (publicImage(src) && checkFiles && !existsSync(join(root,'public',src))) errors.push('Missing image file: ' + src);
  };
  if (!artist.hero) pendingContent.push('ana fotoğraf (isteğe bağlı)');
  else {
    image(artist.hero.src,'hero'); requireText(artist.hero.alt,'hero alt');
    for (const field of ['position','mobilePosition']) if(typeof artist.hero[field] !== 'string' || !/^[a-zA-Z0-9% .-]+$/.test(artist.hero[field])) errors.push('Invalid hero position');
  }
  if(artist.aboutImage) {
    image(artist.aboutImage.src,'about image'); requireText(artist.aboutImage.alt,'about image alt');
    if(!(artist.aboutImage.width > 0 && artist.aboutImage.height > 0)) errors.push('Invalid about image dimensions');
  }
  if (!Array.isArray(artist.socialLinks)) errors.push('socialLinks must be an array');
  for (const social of artist.socialLinks || []) {
    if(!hosts[social.name] || !httpsUrl(social.href, hosts[social.name])) errors.push('Invalid social link: ' + social.name);
    requireText(social.label,'social label');
  }
  if (new Set((artist.socialLinks || []).map(s=>s.name)).size !== artist.socialLinks?.length) errors.push('Duplicate social network');
  if (!artist.socialLinks?.some(s=>s.name === 'youtube')) pendingContent.push('resmî YouTube kanalı (isteğe bağlı)');
  if(!Array.isArray(songs)) return {errors:[...errors,'songs must be an array'],missing,pendingContent};
  if(!songs.length) pendingContent.push(artist.kind === 'video' ? 'video listesi (isteğe bağlı)' : 'şarkı listesi (isteğe bağlı)');
  const seen = new Set();
  for(const song of songs) {
    requireText(song.title,'release title'); requireText(song.artist,'release artist');
    const releaseKey = song.videoId || song.spotifyUrl || ('upcoming:' + song.title);
    if(song.upcoming !== undefined && typeof song.upcoming !== 'boolean') errors.push('upcoming must be boolean: ' + song.title);
    if(song.upcoming && (song.videoId || song.youtubeUrl || song.spotifyUrl)) errors.push('Upcoming release must not have links yet: ' + song.title);
    if(song.videoId || song.youtubeUrl) {
      if(!/^[a-zA-Z0-9_-]{11}$/.test(song.videoId)) errors.push('Invalid videoId: ' + song.videoId);
      if (!httpsUrl(song.youtubeUrl,hosts.youtube)) errors.push('Invalid release YouTube URL');
      else {
        const u = new URL(song.youtubeUrl);
        const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.pathname === '/watch' ? u.searchParams.get('v') : '';
        if(id !== song.videoId) errors.push('YouTube URL and videoId disagree: ' + song.title);
      }
    } else if(!song.spotifyUrl && !song.upcoming) errors.push('Release needs a YouTube or Spotify link: ' + song.title);
    if(seen.has(releaseKey)) errors.push('Duplicate release: ' + releaseKey); seen.add(releaseKey);
    if(song.instagramUrl && !httpsUrl(song.instagramUrl,hosts.instagram)) errors.push('Invalid Instagram URL: ' + song.title);
    if(song.tiktokUrl && !httpsUrl(song.tiktokUrl,hosts.tiktok)) errors.push('Invalid TikTok URL: ' + song.title);
    if(![...(artist.members || []).map(m=>m.id),'duet'].includes(song.category)) errors.push('Invalid category: ' + song.category);
    if(![artist.name,...(artist.members || []).map(m=>m.name)].includes(song.artist)) errors.push('Release belongs to another artist: ' + song.artist);
    image(song.thumbnail,'release artwork',true);
    if((song.thumbnailWidth !== undefined || song.thumbnailHeight !== undefined) && !(song.thumbnailWidth > 0 && song.thumbnailHeight > 0)) errors.push('Invalid artwork dimensions');
    if(song.thumbnailFit !== undefined && !['cover','contain'].includes(song.thumbnailFit)) errors.push('Invalid artwork fit');
    if(!/^\d{1,3}:[0-5]\d$/.test(song.duration)) errors.push('Invalid duration');
    if(song.spotifyUrl && !httpsUrl(song.spotifyUrl,hosts.spotify)) errors.push('Invalid Spotify URL');
    if(song.publishedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(song.publishedAt) || !Number.isFinite(Date.parse(song.publishedAt)) || new Date(song.publishedAt).toISOString().slice(0,10)!==song.publishedAt)) errors.push('Invalid release date');
  }
  if (!artist.publicationApproved) missing.push('içerik/dil onayı');
  if(strict) errors.push(...missing.map(item=>'Yayın için eksik: ' + item));
  return {errors, missing, pendingContent};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const selected = process.env.ARTIST_ID || JSON.parse(readFileSync('site.json','utf8')).artistId;
  if(!ids.includes(selected)) throw new Error('Unknown ARTIST_ID: ' + selected);
  const publish = process.argv.includes('--publish') || process.env.PUBLISH_SITE === 'true';
  if (process.env.VERCEL_ENV === 'production' && !publish) throw new Error('Production is blocked until PUBLISH_SITE=true and artist publication approval are set.');
  let failed = false;
  const configuredIds = ids.filter(id=>existsSync(join(process.cwd(),'artists',id,'artist.json')));
  for (const id of publish ? [selected] : configuredIds) {
    const directory = join(process.cwd(),'artists',id);
    const artist=JSON.parse(readFileSync(join(directory,'artist.json'),'utf8'));
    const songs=JSON.parse(readFileSync(join(directory,'songs.json'),'utf8'));
    if (artist.id !== id) throw new Error('Artist directory/id mismatch: ' + id);
    const result=validateArtist(artist,songs,{strict:publish});
    console.log(artist.name + ': ' + (result.errors.length ? 'ERROR' : 'OK') + ' | ' + songs.length + ' kayıt');
    if(result.missing.length) console.log('  Bekleyen: ' + result.missing.join(', '));
    if(result.pendingContent.length) console.log('  Sonradan eklenebilir: ' + result.pendingContent.join(', '));
    for(const error of result.errors) console.error('  ' + error);
    failed ||= result.errors.length > 0;
  }
  if(failed) process.exitCode=1;
}
