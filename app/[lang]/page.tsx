import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SocialIcon from '@/components/SocialIcon';
import MusicCatalog, { Artwork } from '@/components/MusicCatalog';
import { artist, releases, latestRelease, isLanguage, isPublished } from '@/lib/artist';
import { uiCopy, ogLocales } from '@/lib/ui-copy';

export function generateStaticParams() { return artist.languages.map(lang => ({ lang })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const title = artist.name + ' — ' + uiCopy[lang].official;
  const description = artist.copy[lang]!.description;
  const canonical = isPublished ? artist.siteUrl + '/' + lang : undefined;
  const languages = isPublished ? Object.fromEntries([
    ...artist.languages.map(code => [code, artist.siteUrl + '/' + code]),
    ['x-default', artist.siteUrl + '/' + artist.defaultLanguage]
  ]) : undefined;
  return {
    title, description,
    alternates: isPublished ? { canonical, languages } : undefined,
    openGraph: { title, description, siteName: artist.name, type: 'website', url: canonical, locale: ogLocales[lang] },
    twitter: { card: 'summary', title, description },
    robots: { index: isPublished, follow: isPublished }
  };
}
export default async function LocalizedHome({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = uiCopy[lang];
  const a = artist.copy[lang]!;
  const video = artist.kind === 'video';
  const youtube = artist.socialLinks.find(s => s.name === 'youtube');
  const hasAbout = Boolean(a.biography.trim() || artist.aboutImage);
  const hasReleases = releases.length > 0;
  const hasSocialLinks = artist.socialLinks.length > 0;
  const schema = {
    '@context': 'https://schema.org', '@type': video ? 'Person' : 'MusicGroup', name: artist.name,
    ...(isPublished ? {url: artist.siteUrl} : {}),
    sameAs: artist.socialLinks.map(s => s.href),
    ...(isPublished && artist.hero ? {image: artist.siteUrl + artist.hero.src} : {})
  };
  const theme = {
    '--bg': artist.theme.background, '--text': artist.theme.text, '--muted': artist.theme.muted, '--gold': artist.theme.accent,
    '--hero-position': artist.hero?.position || 'center top', '--hero-mobile-position': artist.hero?.mobilePosition || 'center top'
  } as CSSProperties;
  return <div lang={lang} style={theme} className="artistSite" data-artist={artist.id} data-kind={artist.kind}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <a className="skipLink" href="#main">{t.skip}</a>
    <div id="top"/>
    <SiteHeader lang={lang} name={artist.name} monogram={artist.monogram} languages={artist.languages} socialLinks={artist.socialLinks} labels={t} video={video} hasAbout={hasAbout} hasReleases={hasReleases}/>
    <main id="main">
      <section className={'hero' + (artist.hero ? '' : ' heroUnconfigured')} aria-labelledby="hero-title">
        {artist.hero && <Image className="heroPhoto" src={artist.hero.src} alt={artist.hero.alt} fill sizes="100vw" unoptimized preload/>}
        <div className="heroShade"/>
        <div className="heroInner container"><div className="heroCopy">
          <p className="eyebrow">{t.official}</p>
          <h1 id="hero-title">{(a.displayName || artist.name).split(' & ').map((part,index) => <Fragment key={part}>{index > 0 && <> <span>&amp;</span> </>}{part}</Fragment>)}</h1>
          {a.tagline && <p className="heroText">{a.tagline}</p>}
          {hasReleases ? <a className="button primary" href="#music">{video ? t.exploreVideos : t.explore}</a>
            : youtube ? <a className="button primary" href={youtube.href} target="_blank" rel="noopener noreferrer"><SocialIcon name="youtube"/>{video ? t.watch : t.listen}</a>
            : hasSocialLinks ? <a className="button primary" href="#follow">{t.stay}</a>
            : hasAbout ? <a className="button primary" href="#about">{t.about}</a> : null}
        </div></div>
      </section>
      {artist.socialLinks.length > 0 && <section className="platformSection" aria-labelledby="platform-title"><div className="container">
        <div className="centerHeading"><p className="eyebrow">{artist.name}</p><h2 id="platform-title">{t.stay}</h2><p>{video ? t.videoStories : t.stories}</p></div>
        <div className="platformLinks">{artist.socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"><SocialIcon name={social.name}/><span>{social.label}</span></a>)}</div>
      </div></section>}
      {latestRelease && <section className="latestSection section" aria-labelledby="latest-title"><div className="container">
        <div className="sectionHeading"><p className="eyebrow">{video ? t.watchNow : t.listenNow}</p><h2 id="latest-title">{video ? t.latestVideo : t.latest}</h2></div>
        <article className="releaseFeature">
          <a className="latestArtLink" href={latestRelease.youtubeUrl || latestRelease.spotifyUrl} target="_blank" rel="noopener noreferrer" aria-label={latestRelease.title + (latestRelease.youtubeUrl ? ' — YouTube' : ' — Spotify')}>
            <Artwork release={latestRelease} monogram={artist.monogram} className="latestArtwork" sizes="(max-width: 700px) 90vw, 390px"/>
            <span className="artPlay" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m9 5 11 7-11 7Z"/></svg></span>
          </a>
          <div className="releaseInfo"><p className="eyebrow">{video ? t.newVideo : t.newMusic}</p><h3>{latestRelease.title}</h3>
            <p className="releaseMeta">{latestRelease.artist}{latestRelease.publishedAt && <span>{latestRelease.publishedAt.slice(0,4)}</span>}</p>
            <p className="releaseCaption">{video ? t.fullVideo : t.fullSong}</p>
            {latestRelease.youtubeUrl ? <a className="button primary" href={latestRelease.youtubeUrl} target="_blank" rel="noopener noreferrer"><SocialIcon name="youtube"/>{video ? t.watch : t.listen}</a> : <a className="button primary" href={latestRelease.spotifyUrl} target="_blank" rel="noopener noreferrer"><SocialIcon name="spotify"/>Spotify</a>}
            {latestRelease.youtubeUrl && latestRelease.spotifyUrl && <a className="textLink streamingLink" href={latestRelease.spotifyUrl} target="_blank" rel="noopener noreferrer">Spotify ↗</a>}
          </div>
        </article>
      </div></section>}
      {hasReleases && <section className="musicSection section" id="music" aria-labelledby="music-title"><div className="container">
        <div className="sectionHeading"><p className="eyebrow">{video ? t.videos : t.music}</p><h2 id="music-title">{video ? t.allVideos : t.allSongs}</h2></div>
        <MusicCatalog lang={lang} releases={releases} members={artist.members} monogram={artist.monogram} labels={t} video={video} socialLinks={artist.socialLinks}/>
      </div></section>}
      {hasAbout && <section className="aboutSection section" id="about" aria-labelledby="about-title"><div className={'aboutInner container' + (artist.aboutImage ? '' : ' aboutTextOnly')}>
        {artist.aboutImage && <div className="aboutPortrait"><Image src={artist.aboutImage.src} alt={artist.aboutImage.alt} width={artist.aboutImage.width} height={artist.aboutImage.height} sizes="(max-width: 700px) 90vw, 440px" unoptimized/></div>}
        <div className="aboutCopy"><p className="eyebrow">{t.about}</p><h2 id="about-title">{a.displayName || artist.name}</h2>
          {a.biography && <p>{a.biography}</p>}
          {youtube && <a className="textLink" href={youtube.href} target="_blank" rel="noopener noreferrer">{t.visit} <span aria-hidden="true">↗</span></a>}
        </div>
      </div></section>}
      {hasSocialLinks && <section className="followSection section" id="follow" aria-labelledby="follow-title"><div className="container">
        <p className="eyebrow">{t.touch}</p><h2 id="follow-title">{t.continues}</h2>
        {youtube && <p>{video ? t.videoCta : t.cta}</p>}
        <div className="followLinks">{artist.socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"><SocialIcon name={social.name}/>{social.label}<span aria-hidden="true">↗</span></a>)}</div>
      </div></section>}
    </main>
    <footer className="siteFooter"><div className="footerInner container">
      <Link className="brand footerBrand" href={'/' + lang + '#top'}>{artist.name.split(' & ').map((part,index) => <Fragment key={part}>{index > 0 && <> <i>&amp;</i> </>}{part}</Fragment>)}</Link>
      <p>© {new Date().getFullYear()} {artist.name}. {t.rights}</p>
      <div className="footerSocial">{artist.socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}><SocialIcon name={social.name}/></a>)}</div>
    </div></footer>
  </div>;
}
