import type { Metadata } from 'next';
import { artist, isPublished } from '@/lib/artist';
import './globals.css';

const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="' + artist.theme.background + '"/><text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="' + artist.theme.accent + '">' + artist.monogram + '</text></svg>';
export const metadata: Metadata = {
  ...(isPublished && artist.siteUrl ? {metadataBase: new URL(artist.siteUrl)} : {}),
  title: artist.name,
  description: artist.copy[artist.defaultLanguage]!.description,
  icons: { icon: 'data:image/svg+xml,' + encodeURIComponent(icon) },
  robots: { index: isPublished, follow: isPublished }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang={artist.defaultLanguage} suppressHydrationWarning><body>{children}</body></html>;
}
