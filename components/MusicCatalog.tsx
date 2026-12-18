"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Language, Release, SocialLink, SocialName } from "@/lib/artist-types";
import SocialIcon from "@/components/SocialIcon";
import type { UiCopy } from "@/lib/ui-copy";

type Filter = "all" | Release["category"];


function Icon({ name }: { name: "search" | "grid" | "list" | "play" | "close" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {name === "search" ? <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" /></> : null}
      {name === "grid" ? <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="3" y="15" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /></> : null}
      {name === "list" ? <><path d="M8 5h13M8 12h13M8 19h13" /><path d="M3 5h.01M3 12h.01M3 19h.01" strokeWidth="3" /></> : null}
      {name === "play" ? <path d="m9 5 11 7-11 7V5Z" fill="currentColor" stroke="none" /> : null}
      {name === "close" ? <path d="m6 6 12 12M18 6 6 18" /> : null}
    </svg>
  );
}

export function Artwork({
  release,
  monogram,
  className = "trackArtwork",
  sizes = "(max-width: 600px) 45vw, (max-width: 1050px) 30vw, 280px",
  priority = false,
}: {
  release: Release;
  monogram: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  return (
    <div className={className}>
      {failedSource === release.thumbnail ? (
        <div className="artworkFallback" aria-hidden="true">
          <span>{monogram}</span>
          <span>{release.title}</span>
        </div>
      ) : (
        <Image
          src={release.thumbnail}
          alt=""
          fill
          sizes={sizes}
          preload={priority}
          unoptimized={release.thumbnailUnoptimized}
          style={{ objectFit: release.thumbnailFit || 'cover' }}
          onError={() => setFailedSource(release.thumbnail)}
        />
      )}
    </div>
  );
}

function normalizeSearch(value: string, lang: Language) {
  return value.toLocaleLowerCase(lang).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ə/g, "e").replace(/ı/g, "i").trim();
}

const platformOrder: SocialName[] = ["spotify", "youtube", "instagram", "tiktok"];
const platformLabel: Record<SocialName, string> = { spotify: "Spotify", youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok" };

function SongDialog({ release, onClose, socialLinks, monogram, labels: t }: {
  release: Release | null; onClose: () => void; socialLinks: SocialLink[]; monogram: string; labels: UiCopy;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (release && !dialog.open) dialog.showModal();
    if (!release && dialog.open) dialog.close();
  }, [release]);
  const links: { name: SocialName; href: string; direct: boolean }[] = [];
  if (release) {
    for (const name of platformOrder) {
      const direct = name === "spotify" ? release.spotifyUrl : name === "youtube" ? release.youtubeUrl : name === "instagram" ? release.instagramUrl : release.tiktokUrl;
      const href = direct || socialLinks.find((social) => social.name === name)?.href;
      if (href) links.push({ name, href, direct: Boolean(direct) });
    }
  }
  return (
    <dialog
      ref={ref}
      className="songDialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => { if (event.target === ref.current) ref.current?.close(); }}
    >
      {release ? (
        <div className="songDialogBody">
          <button className="iconButton songDialogClose" type="button" aria-label={t.closeDialog} title={t.closeDialog} onClick={() => ref.current?.close()}>
            <Icon name="close" />
          </button>
          <Artwork release={release} monogram={monogram} className="songDialogArt" sizes="(max-width: 600px) 80vw, 396px" />
          <p className="eyebrow">{release.artist}</p>
          <h3 id={titleId}>{release.title}</h3>
          <p className="trackMeta"><span>{release.duration}</span></p>
          <p className="songDialogHint">{t.chooseWhere}</p>
          <div className="songDialogLinks">
            {links.map((link) => (
              <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${platformLabel[link.name]}: ${release.title} (${t.newTab})`}>
                <SocialIcon name={link.name} />
                <span>{platformLabel[link.name]}{link.direct ? null : <small>{t.profileLink}</small>}</span>
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export function MusicCatalog({ lang, releases, members, monogram, labels: t, video, socialLinks = [] }: {
  lang: Language; releases: Release[]; socialLinks?: SocialLink[]; members: { id: string; name: string }[]; monogram: string; labels: UiCopy; video: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  useEffect(() => { if (window.matchMedia("(max-width: 600px)").matches) setView("list"); }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Release | null>(null);
  function openSong(event: React.MouseEvent<HTMLAnchorElement>, release: Release) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelected(release);
  }
  const searchId = useId();
  const resultsId = useId();
  const searchToggle = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const normalizedQuery = normalizeSearch(query, lang);
  const filtered = releases.filter((release) => (
    (filter === "all" || release.category === filter) &&
    normalizeSearch(`${release.title} ${release.artist}`, lang).includes(normalizedQuery)
  ));
  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: t.all },
    ...members.map(member => ({ value: member.id, label: member.name })),
    ...(members.length > 1 ? [{ value: "duet", label: t.duet }] : []),
  ];

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
    searchToggle.current?.focus();
  }

  return (
    <div className="musicCatalog">
      <div className="catalogTools">
        <div className="catalogFilters" role="group" aria-label={t.filter} hidden={members.length < 2}>
          {filters.map((item) => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} aria-controls={resultsId} onClick={() => setFilter(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="catalogActions">
          <button
            ref={searchToggle}
            className="iconButton"
            type="button"
            aria-label={searchOpen ? t.closeSearch : (video ? t.searchVideos : t.search)}
            title={searchOpen ? t.closeSearch : (video ? t.searchVideos : t.search)}
            aria-expanded={searchOpen}
            aria-controls={searchId}
            onClick={() => searchOpen ? closeSearch() : setSearchOpen(true)}
          >
            <Icon name={searchOpen ? "close" : "search"} />
          </button>
          <button className="iconButton" type="button" aria-label={t.grid} title={t.grid} aria-pressed={view === "grid"} aria-controls={resultsId} onClick={() => setView("grid")}>
            <Icon name="grid" />
          </button>
          <button className="iconButton" type="button" aria-label={t.list} title={t.list} aria-pressed={view === "list"} aria-controls={resultsId} onClick={() => setView("list")}>
            <Icon name="list" />
          </button>
        </div>
      </div>

      <div className="catalogSearch" id={searchId} hidden={!searchOpen}>
        {searchOpen ? <>
          <label className="catalogSearchLabel" htmlFor={`${searchId}-input`}>{video ? t.searchVideos : t.search}</label>
          <div className="catalogSearchField">
            <input
              ref={searchInput}
              id={`${searchId}-input`}
              type="search"
              value={query}
              placeholder={t.placeholder}
              aria-controls={resultsId}
              autoFocus
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  closeSearch();
                }
              }}
            />
            {query ? <button className="iconButton" type="button" aria-label={t.clear} title={t.clear} onClick={() => { setQuery(""); searchInput.current?.focus(); }}><Icon name="close" /></button> : null}
          </div>
        </> : null}
      </div>

      <p className="catalogResults" role="status" aria-live="polite" aria-atomic="true">
        {filtered.length} {video ? t.videoResults : t.results}
      </p>
      <div className="trackGrid" data-view={view} id={resultsId}>
        {filtered.map((release) => release.upcoming ? (
          <div key={'upcoming:' + release.title} className="trackCard trackUpcoming" aria-label={`${release.title} — ${t.soon}`}>
            <Artwork release={release} monogram={monogram} sizes={view === "list" ? "96px" : undefined} />
            <span className="soonBadge">{t.soon}</span>
            <div className="trackDetails">
              <h3 className="trackTitle">{release.title}</h3>
              <p className="trackMeta"><span>{release.artist}</span><span aria-hidden="true">·</span><span>{release.duration}</span></p>
            </div>
          </div>
        ) : (
          <a key={release.videoId || release.spotifyUrl} className="trackCard" href={release.youtubeUrl || release.spotifyUrl} aria-haspopup="dialog" aria-label={`${t.songDetails}: ${release.title} — ${release.artist}`} onClick={(event) => openSong(event, release)}>
            <Artwork release={release} monogram={monogram} sizes={view === "list" ? "96px" : undefined} />
            <div className="trackDetails">
              <h3 className="trackTitle">{release.title}</h3>
              <p className="trackMeta"><span>{release.artist}</span><span aria-hidden="true">·</span><span>{release.duration}</span></p>
            </div>
            <span className="trackPlay" aria-hidden="true"><Icon name="play" /></span>
          </a>
        ))}
      </div>
      <SongDialog release={selected} onClose={() => setSelected(null)} socialLinks={socialLinks} monogram={monogram} labels={t} />
      {filtered.length === 0 ? (
        <div className="catalogEmpty">
          <h3>{t.empty}</h3>
          <p>{t.emptyHint}</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("all"); }}>{t.reset}</button>
        </div>
      ) : null}
    </div>
  );
}

export default MusicCatalog;
