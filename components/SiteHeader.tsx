'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import SocialIcon from './SocialIcon';
import type { Language, SocialLink } from '@/lib/artist-types';
import type { UiCopy } from '@/lib/ui-copy';
import { languageNames } from '@/lib/ui-copy';

type Props = {
  lang: Language; name: string; monogram: string; languages: Language[]; socialLinks: SocialLink[];
  labels: UiCopy; video: boolean; hasAbout: boolean; hasReleases: boolean;
};
export default function SiteHeader({ lang, name, monogram, languages, socialLinks, labels:t, video, hasAbout, hasReleases }: Props) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => { document.documentElement.lang = lang; setOpen(false); }, [lang, pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  const nav = [
    { href: '/' + lang + '#top', label: t.home },
    ...(hasReleases ? [{ href: '/' + lang + '#music', label: video ? t.videos : t.music }] : []),
    ...(hasAbout ? [{ href: '/' + lang + '#about', label: t.about }] : []),
    ...(socialLinks.length ? [{ href: '/' + lang + '#follow', label: t.follow }] : [])
  ];
  return <header className="siteHeader">
    <div className="headerInner container">
      <Link href={'/' + lang + '#top'} className="brand" aria-label={name}>
        <span className="brandMark" aria-hidden="true">{monogram[0]}<span>{monogram.slice(1)}</span></span><span>{name.split(' & ').map((part,index) => <Fragment key={part}>{index > 0 && <> <i>&amp;</i> </>}{part}</Fragment>)}</span>
      </Link>
      <nav className="desktopNav" aria-label={t.mainNav}>{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <div className="headerActions">
        {languages.length > 1 && <nav className="languageOptions" aria-label={t.language}>{languages.filter(code => code !== lang).map(code => <Link className="languageToggle" key={code} href={'/' + code} hrefLang={code} aria-label={languageNames[code]}>{code.toUpperCase()}</Link>)}</nav>}
        <div className="headerSocial">{socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}><SocialIcon name={social.name}/></a>)}</div>
        <button ref={menuButton} className="menuToggle iconButton" type="button" aria-controls="mobile-nav" aria-expanded={open} aria-label={open ? t.closeMenu : t.openMenu} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{open ? <path d="m6 6 12 12M6 18 18 6"/> : <path d="M4 8h16M4 16h16"/>}</svg>
        </button>
      </div>
    </div>
    <nav id="mobile-nav" className="mobileNav" hidden={!open} aria-label={t.mobileNav}>
      {nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
      <div className="mobileSocial">{socialLinks.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">{social.label}<SocialIcon name={social.name}/></a>)}</div>
    </nav>
  </header>;
}
