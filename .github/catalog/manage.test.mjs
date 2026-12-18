import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {videoId,parseCatalog,validate,upsert,imageSize} from './manage.mjs';
const config=JSON.parse(fs.readFileSync('.github/catalog/config.json','utf8'));
const source=fs.readFileSync(config.catalogPath,'utf8');
const parsed=parseCatalog(source,config.format);
const key=config.format==='javascript'?'id':'videoId';
const withVideo=parsed.songs.filter(s=>s[key]);
const fakeCover=async()=>({thumbnail:'https://i.ytimg.com/vi/TESTvideo01/hqdefault.jpg',thumbnailWidth:480,thumbnailHeight:360,thumbnailUnoptimized:true,thumbnailFit:'contain'});
const input={operation:'add',youtube:'https://youtu.be/TESTvideo01',title:'Yeni şarkı — Пісня & Song',artist:Object.keys(config.artists)[0],duration:'3:25',publishedAt:'2026-01-01'};
test('current catalog is valid and parsing preserves the rest of the file',()=>{
  validate(parsed.songs,config);
  const roundTrip=parsed.prefix+JSON.stringify(parsed.songs,null,2)+parsed.suffix;
  assert.deepEqual(parseCatalog(roundTrip,config.format).songs,parsed.songs);
  assert.ok(parsed.songs.length>0);
});
test('add prepends one real-shaped entry without changing existing data',async()=>{
  const snapshot=JSON.stringify(parsed.songs);
  const next=await upsert(parsed.songs,input,config,{coverResolver:fakeCover});
  assert.equal(next.length,parsed.songs.length+1);
  assert.equal(next[0][key],'TESTvideo01');
  assert.equal(next[0].title,input.title);
  assert.equal(JSON.stringify(next.slice(1)),snapshot);
  assert.equal(JSON.stringify(parsed.songs),snapshot);
  assert.deepEqual(parseCatalog(parsed.prefix+JSON.stringify(next,null,2)+parsed.suffix,config.format).songs,next);
});
test('update preserves custom artwork, all unknown metadata and catalog order',{skip:!withVideo.length},async()=>{
  const old=withVideo[Math.min(1,withVideo.length-1)];
  const next=await upsert(parsed.songs,{...input,operation:'update',youtube:old[key],title:'Düzeltilmiş başlık',artist:old.artist,duration:old.duration,publishedAt:'',cover:''},config,{coverResolver:()=>{throw new Error('Must not replace existing art');}});
  const index=parsed.songs.indexOf(old);
  assert.deepEqual(next[index],{...old,title:'Düzeltilmiş başlık'});
  assert.equal(next.length,parsed.songs.length);
  assert.deepEqual(next.filter((_,i)=>i!==index),parsed.songs.filter((_,i)=>i!==index));
});
test('duplicates, wrong artist, unsafe URLs, malformed fields and future dates fail',async()=>{
  if(withVideo.length) await assert.rejects(upsert(parsed.songs,{...input,youtube:withVideo[0][key]},config));
  for(const change of [{artist:'Other artist'},{youtube:'https://example.com/watch?v=TESTvideo01'},{title:'<script>alert(1)</script>'},{duration:'3:99'},{publishedAt:'2026-02-30'},{publishedAt:'2999-01-01'},{operation:'delete'}]) await assert.rejects(upsert(parsed.songs,{...input,...change},config,{coverResolver:fakeCover}));
  await assert.rejects(upsert(parsed.songs,{...input,operation:'update'},config));
});
test('supported YouTube links are normalized and music Shorts are rejected',()=>{
  for(const url of ['https://youtu.be/TESTvideo01?si=x','https://www.youtube.com/watch?v=TESTvideo01&list=x','TESTvideo01']) assert.equal(videoId(url),'TESTvideo01');
  assert.throws(()=>videoId('https://youtube.com.evil.example/watch?v=TESTvideo01'));
  assert.throws(()=>videoId('https://youtube.com/shorts/TESTvideo01'));
  assert.equal(videoId('https://youtube.com/shorts/TESTvideo01',true),'TESTvideo01');
});
test('PNG dimensions are read, not invented',()=>{
  const b=Buffer.alloc(32);Buffer.from([137,80,78,71,13,10,26,10]).copy(b);b.writeUInt32BE(3000,16);b.writeUInt32BE(3000,20);
  assert.deepEqual(imageSize(b),[3000,3000]);
});

test('adding a song that was announced as coming soon replaces it, keeps its cover and moves it to the top',{skip:!parsed.songs.some(s=>s.upcoming)},async()=>{
  const soon=parsed.songs.find(s=>s.upcoming);
  const next=await upsert(parsed.songs,{...input,title:soon.title,artist:soon.artist,cover:''},config,{coverResolver:()=>{throw new Error('Must keep the square cover');}});
  assert.equal(next.length,parsed.songs.length);
  assert.equal(next[0].title,soon.title);
  assert.equal(next[0].thumbnail,soon.thumbnail);
  assert.equal(next[0].upcoming,undefined);
  assert.equal(next[0].youtubeUrl,'https://www.youtube.com/watch?v=TESTvideo01');
  assert.equal(next.filter(s=>s.title===soon.title).length,1);
});
