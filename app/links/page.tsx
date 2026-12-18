import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Image from 'next/image';
import SocialIcon from '@/components/SocialIcon';
import { Artwork } from '@/components/MusicCatalog';
import { artist, latestRelease, isPublished } from '@/lib/artist';
import { uiCopy } from '@/lib/ui-copy';

export const metadata: Metadata = {
  title: artist.name + ' — Links',
  description: artist.copy[artist.defaultLanguage]!.description,
  robots: { index: false, follow: true },
  openGraph: { title: artist.name, description: artist.copy[artist.defaultLanguage]!.description, siteName: artist.name, type: 'website', url: isPublished ? artist.siteUrl + '/links' : undefined }
};

export default function LinksPage() {
  const lang = artist.defaultLanguage;
  const t = uiCopy[lang];
  const video = artist.kind === 'video';
  const home = '/' + lang;
  const theme = {
    '--bg': artist.theme.background, '--text': artist.theme.text, '--muted': artist.theme.muted, '--gold': artist.theme.accent
  } as CSSProperties;
  const latestHref = latestRelease?.youtubeUrl || latestRelease?.spotifyUrl;
  return <div lang={lang} style={theme} className="artistSite linksPage" data-artist={artist.id}>
    <main className="linksInner">
      {artist.hero ? <Image className="linksAvatar" src={artist.hero.src} alt={artist.hero.alt} width={112} height={112} unoptimized priority/> : <div className="linksAvatar linksMonogram" aria-hidden="true">{artist.monogram}</div>}
      <h1>{artist.name.split(' & ').map((part, index) => <Fragment key={part}>{index > 0 && <> <span>&amp;</span> </>}{part}</Fragment>)}</h1>
      {artist.copy[lang]?.tagline && <p className="linksTagline">{artist.copy[lang]!.tagline}</p>}
      {latestRelease && latestHref && <a className="linksLatest" href={latestHref} target="_blank" rel="noopener noreferrer">
        <Artwork release={latestRelease} monogram={artist.monogram} className="linksLatestArt" sizes="72px"/>
        <span><small>{video ? t.newVideo : t.newMusic}</small><strong>{latestRelease.title}</strong></span>
        <SocialIcon name={latestRelease.youtubeUrl ? 'youtube' : 'spotify'}/>
      </a>}
      <nav className="linksList" aria-label={artist.name}>
        {artist.socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"><SocialIcon name={social.name}/><span>{social.label}</span></a>)}
        <a className="linksSite" href={home}><span>{(video ? t.allVideos : t.allSongs).replace(/[.。]$/, '')} · {artist.siteUrl?.replace('https://', '')}</span></a>
      </nav>
    </main>
  </div>;
}
