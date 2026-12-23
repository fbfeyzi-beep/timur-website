import { redirect } from 'next/navigation';
import { artist } from '@/lib/artist';
import LocalizedHome from './[lang]/page';

export default function Home() {
  if (process.env.STATIC_EXPORT === 'true') {
    return <LocalizedHome params={Promise.resolve({ lang: artist.defaultLanguage })}/>;
  }
  // Instagram profilindeki kısa adres: düz alan adı bağlantı sayfasını açar.
  redirect('/links');
}
