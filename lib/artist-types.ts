export type Language = 'az' | 'en' | 'tr' | 'uk' | 'ru';
export type SocialName = 'youtube' | 'instagram' | 'tiktok' | 'spotify';
export type SocialLink = { name: SocialName; label: string; href: string };
export type ArtistCopy = { tagline: string; description: string; biography: string; displayName?: string };
export type ArtistConfig = {
  id: string;
  name: string;
  members: { id: string; name: string }[];
  monogram: string;
  kind: 'music' | 'video';
  defaultLanguage: Language;
  languages: Language[];
  siteUrl: string | null;
  publicationApproved: boolean;
  hero: { src: string; alt: string; position: string; mobilePosition: string } | null;
  aboutImage: { src: string; alt: string; width: number; height: number } | null;
  socialLinks: SocialLink[];
  theme: { background: string; text: string; muted: string; accent: string };
  copy: Partial<Record<Language, ArtistCopy>>;
};
export type Release = {
  videoId?: string;
  title: string;
  artist: string;
  category: string;
  youtubeUrl?: string;
  spotifyUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  thumbnail: string;
  thumbnailWidth?: number;
  thumbnailHeight?: number;
  thumbnailFit?: 'cover' | 'contain';
  thumbnailUnoptimized?: boolean;
  duration: string;
  publishedAt?: string;
  /** Henüz yayımlanmadı: kartta "yakında" görünür, bağlantı yok. */
  upcoming?: boolean;
};
