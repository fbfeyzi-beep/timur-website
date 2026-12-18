import fs from 'node:fs';
import path from 'node:path';
import { runInNewContext } from 'node:vm';
import { pathToFileURL } from 'node:url';

export function videoId(value, allowShorts = false) {
  let id = value.trim();
  if (!/^[\w-]{11}$/.test(id)) {
    let u;
    try { u = new URL(id); } catch { throw new Error('Gecerli bir YouTube baglantisi girin.'); }
    if (u.protocol !== 'https:' || u.username || u.password || !['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(u.hostname)) throw new Error('Yalnizca HTTPS YouTube baglantisi kabul edilir.');
    if (u.pathname.startsWith('/shorts/') && !allowShorts) throw new Error('Sarki sitesine Shorts yerine tam sarkinin baglantisini girin.');
    id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.pathname === '/watch' ? u.searchParams.get('v') : /^\/(shorts|embed|live)\/[\w-]{11}$/.test(u.pathname) ? u.pathname.split('/')[2] : '';
  }
  if (!/^[\w-]{11}$/.test(id || '')) throw new Error('YouTube video kimligi gecersiz.');
  return id;
}

export function parseCatalog(text, format) {
  if (format === 'json') return { songs: JSON.parse(text), prefix: '', suffix: '' };
  const marker = format === 'typescript' ? 'export const releases: Release[] = ' : 'const songs=';
  const start = text.indexOf(marker);
  if (start < 0) throw new Error('Katalog bicimi degismis; otomatik islem durduruldu.');
  const begin = text.indexOf('[', start + marker.length);
  let depth = 0, quote = '', escaped = false, end = -1;
  for (let i=begin; i<text.length; i++) {
    const c=text[i];
    if (quote) { if (escaped) escaped=false; else if (c==='\\') escaped=true; else if (c===quote) quote=''; continue; }
    if (c==='"' || c==="'") { quote=c; continue; }
    if (c==='[') depth++;
    if (c===']' && --depth===0) { end=i+1; break; }
  }
  if (begin < 0 || end < 0) throw new Error('Katalog dizisi okunamadi.');
  const source=text.slice(begin,end);
  // Only the existing repository's data literal is evaluated, never form inputs.
  const songs = format === 'typescript' ? JSON.parse(source) : JSON.parse(JSON.stringify(runInNewContext('('+source+')', Object.create(null), {timeout:100})));
  return {songs,prefix:text.slice(0,begin),suffix:text.slice(end)};
}

export function validate(songs, config) {
  if (!Array.isArray(songs) || !songs.length) throw new Error('Katalog bos veya gecersiz.');
  const seen=new Set();
  for (const s of songs) {
    const id=s[config.format==='javascript'?'id':'videoId'];
    const ident=id||s.spotifyUrl||(s.upcoming?'upcoming:'+s.title:'');
    if ((id ? !/^[\w-]{11}$/.test(id) : !(s.spotifyUrl||s.upcoming)) || seen.has(ident)) throw new Error('Gecersiz veya yinelenen kayit: '+ident);
    seen.add(ident);
    if (typeof s.title!=='string' || !s.title.trim()) throw new Error('Baslik eksik.');
    if (!Object.hasOwn(config.artists,s.artist) || config.artists[s.artist]!==s[config.format==='javascript'?'cat':'category']) throw new Error('Sanatci ve kategori eslesmiyor: '+s.title);
    if (!/^\d{1,3}:[0-5]\d$/.test(s.duration)) throw new Error('Sure dakika:saniye biciminde olmali: '+s.title);
  }
}

export function imageSize(b) {
  if (b.length>24 && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return [b.readUInt32BE(16),b.readUInt32BE(20)];
  if (b.length>30 && b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP') {
    const tag=b.toString('ascii',12,16);
    if(tag==='VP8X') return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
    if(tag==='VP8 ') return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];
    if(tag==='VP8L') return [1+(b.readUInt32LE(21)&0x3fff),1+((b.readUInt32LE(21)>>14)&0x3fff)];
  }
  if(b.length>4 && b[0]===255 && b[1]===216) {
    let i=2;
    while(i+8<b.length) {
      if(b[i]!==255) break;
      while(b[i]===255) i++;
      const marker=b[i++];
      if(marker===217 || marker===218) break;
      if(marker===216 || marker===1 || (marker>=208 && marker<=215)) continue;
      const length=b.readUInt16BE(i);
      if(length<2 || i+length>b.length) break;
      if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)) return [b.readUInt16BE(i+5),b.readUInt16BE(i+3)];
      i+=length;
    }
  }
  throw new Error('Kapak olculeri okunamadi. JPG, PNG veya WebP kullanin.');
}

async function readRemoteImage(url) {
  const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error('YouTube kapagi alinamadi.');
  const chunks=[];let bytes=0;
  for await(const chunk of res.body) { bytes+=chunk.length; if(bytes>20000000) throw new Error('Kapak cok buyuk.'); chunks.push(chunk); }
  const [width,height]=imageSize(Buffer.concat(chunks));
  if(width<320 || height<180) throw new Error('YouTube kapagi henuz hazir degil.');
  return {thumbnail:url,thumbnailWidth:width,thumbnailHeight:height,thumbnailFit:'contain',thumbnailUnoptimized:true};
}

export async function resolveCover(value,id,config,root) {
  if (value) {
    if(/^\/images\/[a-zA-Z0-9_/.\-]+$/.test(value) && !value.split('/').includes('..')) {
      const file=path.join(root,config.projectRoot,'public',value);
      const [width,height]=imageSize(fs.readFileSync(file));
      return {thumbnail:value,thumbnailWidth:width,thumbnailHeight:height,thumbnailFit:'contain',thumbnailUnoptimized:true};
    }
    if(!new RegExp('^https://i\\.ytimg\\.com/vi/'+id+'/(maxresdefault|sddefault|hqdefault|mqdefault)\\.jpg$').test(value)) throw new Error('Kapak, bu videonun YouTube gorseli veya projeye yuklenmis /images/ yolu olmali.');
    return readRemoteImage(value);
  }
  for(const size of ['maxresdefault','sddefault','hqdefault']) {
    try { return await readRemoteImage('https://i.ytimg.com/vi/'+id+'/'+size+'.jpg'); } catch {}
  }
  throw new Error('Videonun kapagi YouTube uzerinden alinamadi. Videonun yayinda oldugunu kontrol edin.');
}

export async function upsert(songs,input,config,{root=process.cwd(),coverResolver=resolveCover}={}) {
  validate(songs,config);
  if(!['add','update'].includes(input.operation)) throw new Error('Islem add veya update olmali.');
  const id=videoId(String(input.youtube||''),config.kind==='video');
  const key=config.format==='javascript'?'id':'videoId';
  const index=songs.findIndex(s=>s[key]===id);
  if(input.operation==='add' && index>=0) throw new Error('Bu video zaten var. Duzeltmek icin update secin.');
  if(input.operation==='update' && index<0) throw new Error('Bu video katalogda yok. Yeni kayit icin add secin.');
  const title=String(input.title||'').trim();
  if(!title || title.length>200 || /[\x00-\x1f<>]/.test(title)) throw new Error('Baslik 1-200 karakter olmali, HTML icermemeli.');
  if(!Object.hasOwn(config.artists,input.artist)) throw new Error('Bu siteye ait sanatciyi secin.');
  const duration=String(input.duration||'').trim();
  if(!/^\d{1,3}:[0-5]\d$/.test(duration)) throw new Error('Sureyi 3:25 gibi dakika:saniye olarak girin.');
  const date=String(input.publishedAt||'').trim();
  if(date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10)!==date || date>new Date().toISOString().slice(0,10))) throw new Error('Yayin tarihi gecersiz veya gelecekte. Yalnizca yayimlanmis icerik ekleyin.');
  // A song announced as "coming soon" becomes the published entry (keeps its square cover) and moves to the top.
  const norm=v=>String(v||'').toLocaleLowerCase().replace(/\s+/g,' ').trim();
  const upcomingIndex=index<0?songs.findIndex(s=>s.upcoming && norm(s.title)===norm(title)):-1;
  const old=index>=0?songs[index]:upcomingIndex>=0?songs[upcomingIndex]:null;
  const entry={...old,[key]:id,title,artist:input.artist,[config.format==='javascript'?'cat':'category']:config.artists[input.artist],duration};
  if(config.format!=='javascript') entry.youtubeUrl='https://www.youtube.com/watch?v='+id;
  if(date && config.supportsDate!==false) entry.publishedAt=date;
  const cover=String(input.cover||'').trim();
  if(config.supportsCover===false && cover) throw new Error('Bu site kapagi dogrudan YouTube videosundan alir; kapak alanini bos birakin.');
  delete entry.upcoming;
  if(config.supportsCover!==false && (!old || cover)) {
    Object.assign(entry,await coverResolver(cover,id,config,root));
    if(config.format==='typescript') delete entry.thumbnailFit;
  }
  // For an update, blank optional fields preserve original cover, date and all other metadata.
  const next=songs.filter((_,i)=>i!==upcomingIndex);
  if(index<0) next.unshift(entry); else next[index]=entry;
  validate(next,config);
  return next;
}

async function main() {
  const config=JSON.parse(fs.readFileSync('.github/catalog/config.json','utf8'));
  if(process.env.GITHUB_REPOSITORY && process.env.GITHUB_REPOSITORY!==config.repository) throw new Error('Yanlis depo: bu yapilandirma '+config.repository+' icindir.');
  const text=fs.readFileSync(config.catalogPath,'utf8');
  const parsed=parseCatalog(text,config.format);
  validate(parsed.songs,config);
  if(process.argv[2]==='check') { console.log(config.name+': '+parsed.songs.length+' kayit dogrulandi.'); return; }
  if(process.argv[2]!=='upsert') throw new Error('Kullanim: node .github/catalog/manage.mjs check|upsert');
  const input=JSON.parse(process.env.CATALOG_INPUT || '{}');
  const songs=await upsert(parsed.songs,input,config);
  const updated=parsed.prefix+JSON.stringify(songs,null,2)+parsed.suffix+(config.format==='json'?'\n':'');
  fs.writeFileSync(config.catalogPath,updated);
  console.log(input.operation==='add'?'Yeni kayit eklendi.':'Mevcut kayit duzeltildi.');
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) main().catch(e=>{console.error(e.message);process.exitCode=1;});
