import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import SocialIcon from '@/components/SocialIcon';
import { Artwork } from '@/components/MusicCatalog';
import { artist, releases, isPublished } from '@/lib/artist';
import { uiCopy } from '@/lib/ui-copy';

export const metadata: Metadata = {
  title: (artist.copy[artist.defaultLanguage]!.displayName || artist.name) + ' — YouTube, TikTok',
  description: artist.copy[artist.defaultLanguage]!.description,
  robots: { index: false, follow: true },
  openGraph: { title: artist.name, description: artist.copy[artist.defaultLanguage]!.description, siteName: artist.name, type: 'website', url: isPublished ? artist.siteUrl + '/links' : undefined }
};

export default function LinksPage() {
  const lang = artist.defaultLanguage;
  const t = uiCopy[lang];
  const copy = artist.copy[lang]!;
  const name = copy.displayName || artist.name;
  const theme = {
    '--bg': artist.theme.background, '--text': artist.theme.text, '--muted': artist.theme.muted, '--gold': artist.theme.accent
  } as CSSProperties;
  const social = (key: string) => artist.socialLinks.find(item => item.name === key);
  const main = [
    { link: social('youtube'), note: 'Полные версии песен' },
    { link: social('tiktok'), note: 'Короткие видео' }
  ];
  const instagram = social('instagram');
  const songs = releases.filter(release => !release.upcoming).slice(0, 8);
  return <div lang={lang} style={theme} className="artistSite linksPage" data-artist={artist.id}>
    <main className="linksInner">
      <header className="linksHero">
        <Image src="/images/artists/timur/links-hero.jpg" alt={artist.hero?.alt || name} width={1080} height={1080} unoptimized priority/>
        <div className="linksHeroCopy"><h1>{name}</h1><p>{copy.tagline}</p></div>
      </header>
      <nav className="linksMain" aria-label={t.stay}>
        {main.map(({ link, note }) => link && <a key={link.name} className={'linksBtn linksBtn-' + link.name} href={link.href} target="_blank" rel="noopener noreferrer">
          <SocialIcon name={link.name}/><span><strong>{link.label}</strong><small>{note}</small></span><i aria-hidden="true">→</i>
        </a>)}
        <a className="linksBtn linksBtn-site" href={'/' + lang}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg>
          <span><strong>{t.official}</strong><small>timurofficial.com</small></span><i aria-hidden="true">→</i>
        </a>
      </nav>
      {songs.length > 0 && <section className="linksSongs" aria-labelledby="links-songs">
        <h2 id="links-songs">Песни</h2>
        <ul>{songs.map((release, index) => <li key={release.videoId || release.title}>
          <a className="linksSong" href={release.youtubeUrl || release.spotifyUrl} target="_blank" rel="noopener noreferrer" aria-label={release.title + ' — YouTube'}>
            <Artwork release={release} monogram={artist.monogram} className="linksSongArt" sizes="56px"/>
            <span><strong>{release.title}</strong><small>{index === 0 ? t.newMusic + ' · ' : ''}{release.duration}</small></span>
            <SocialIcon name="youtube"/>
          </a>
          {release.tiktokUrl && <a className="linksSongAlt" href={release.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label={release.title + ' — TikTok'}><SocialIcon name="tiktok"/></a>}
        </li>)}</ul>
      </section>}
      <footer className="linksFoot">
        {instagram && <a href={instagram.href} target="_blank" rel="noopener noreferrer">Instagram</a>}
      </footer>
    </main>
  </div>;
}
