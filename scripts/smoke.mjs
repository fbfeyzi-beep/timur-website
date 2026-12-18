import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const id=process.argv[2] || 'timur';
const artist=JSON.parse(readFileSync('artists/'+id+'/artist.json','utf8'));
const releases=JSON.parse(readFileSync('artists/'+id+'/songs.json','utf8'));
const encode=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;');
const published=process.env.PUBLISH_SITE==='true' && artist.publicationApproved && Boolean(artist.siteUrl) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV==='production');
const server=spawn(process.execPath,[require.resolve('next/dist/bin/next'),'start','--hostname','127.0.0.1','--port','3010'],{env:{...process.env,ARTIST_ID:id},stdio:['ignore','pipe','pipe']});
let output='';
server.stderr.on('data',chunk=>{output+=chunk;});
try {
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(new Error('Server startup timed out: '+output)),20000);
    server.stdout.on('data',chunk=>{output+=chunk;if(output.includes('Ready')){clearTimeout(timer);resolve();}});
    server.once('error',e=>{clearTimeout(timer);reject(e);});
    server.once('exit',code=>{clearTimeout(timer);reject(new Error('Server exited: '+code+' '+output));});
  });
  const origin='http://127.0.0.1:3010';
  const root=await fetch(origin,{redirect:'manual'});
  assert.equal(root.status,307);assert.equal(root.headers.get('location'),'/'+artist.defaultLanguage);
  for(const lang of artist.languages){
    const response=await fetch(origin+'/'+lang);assert.equal(response.status,200);
    const html=await response.text();
    assert.ok(html.includes('data-artist="'+id+'"'));assert.equal(html.includes('noindex'),!published);
    assert.equal(html.includes('rel="canonical"'),published);
    if(published) assert.ok(html.includes('href="'+artist.siteUrl+'/'+lang+'"'));
    for(const social of artist.socialLinks){assert.ok(html.includes('href="'+encode(social.href)+'"'),'Missing rendered social link: '+social.name);}
    assert.equal(html.includes('id="music"'),releases.length>0,'Catalog visibility');
    assert.equal(html.includes('id="follow"'),artist.socialLinks.length>0,'Follow section visibility');
    assert.equal(html.includes('id="about"'),Boolean(artist.copy[lang].biography.trim()||artist.aboutImage),'About section visibility');
    if(releases.length){
      const live=releases.filter(r=>!r.upcoming);
      assert.equal((html.match(/class="trackCard"/g)||[]).length,live.length,'Every published release renders exactly once');
      assert.equal((html.match(/class="trackCard trackUpcoming"/g)||[]).length,releases.length-live.length,'Every upcoming release renders once');
      for(const release of releases){
        if(!release.upcoming)assert.ok(html.includes('href="'+encode(release.youtubeUrl||release.spotifyUrl)+'"'),'Missing song link: '+release.title);
        assert.ok(html.includes(encode(release.title)),'Missing song title: '+release.title);
        assert.ok(html.includes(release.thumbnail),'Missing song artwork URL: '+release.title);
        assert.ok(html.includes(release.duration),'Missing song duration: '+release.title);
      }
      if(live.length)assert.ok(html.includes('aria-label="'+encode(live[0].title)+' — '+(live[0].youtubeUrl?'YouTube':'Spotify')+'"'),'Newest release is featured');
      console.log(lang+': all '+releases.length+' songs, titles, durations, artwork links and latest release rendered');
    }
    if(!releases.length){assert.ok(!html.includes('href="#music"'));assert.ok(!html.includes('href="/'+lang+'#music"'));}
    if(!artist.socialLinks.length)assert.ok(!html.includes('href="/'+lang+'#follow"'));
    if(!releases.length){const youtube=artist.socialLinks.find(s=>s.name==='youtube');if(youtube)assert.ok(html.includes('class="button primary" href="'+encode(youtube.href)+'"'),'Hero links directly to the channel');}
    if(id!=='samir-leyla'){assert.ok(!html.includes('samirleylamusic'));assert.ok(!html.includes('GG4FV7D-4LQ'));}
    if(artist.hero){assert.ok(html.includes(artist.hero.src));const image=await fetch(origin+artist.hero.src);assert.equal(image.status,200);await image.arrayBuffer();}
    console.log(lang+': HTTP 200, correct artist, indexing, assets, social links and conditional sections');
  }
  assert.equal((await fetch(origin+'/invalid-language')).status,404);
  assert.equal((await(await fetch(origin+'/robots.txt')).text()).includes('Disallow: /'),!published);
  console.log('Root redirect, invalid locale 404, and robots rules passed.');
} finally {
  server.kill('SIGTERM');
  const timer=setTimeout(()=>server.kill('SIGKILL'),4000);
  timer.unref();
  server.once('exit',()=>clearTimeout(timer));
}
