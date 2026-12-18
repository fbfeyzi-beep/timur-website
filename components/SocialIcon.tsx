import type { SocialName } from '@/lib/artist-types';
export type { SocialName } from '@/lib/artist-types';

export default function SocialIcon({ name }: { name: SocialName }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {name === 'youtube' && <><path d="M21.6 7.1a3 3 0 0 0-2.1-2.2C17.6 4.4 12 4.4 12 4.4s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.2A30.3 30.3 0 0 0 2 12a30.3 30.3 0 0 0 .4 4.9 3 3 0 0 0 2.1 2.2c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.2A30.3 30.3 0 0 0 22 12a30.3 30.3 0 0 0-.4-4.9Z"/><path d="m10 8.6 5.7 3.4-5.7 3.4Z" fill="var(--bg, #111211)"/></>}
    {name === 'spotify' && <><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M6 9c4-1 8-1 12 1M7 12c3-1 6-1 10 1M8 15c3-.6 5-.6 8 .7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>}
    {name === 'instagram' && <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.4" cy="6.6" r="1.1"/></>}
    {name === 'tiktok' && <path d="M16.5 2c.3 2.8 1.8 4.4 4.5 4.6v3.5a10 10 0 0 1-4.5-1.3v7a6.2 6.2 0 1 1-5.4-6.1v3.6a2.7 2.7 0 1 0 1.8 2.5V2Z"/>}
  </svg>;
}
