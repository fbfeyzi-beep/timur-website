import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const config=JSON.parse(fs.readFileSync('.github/catalog/config.json','utf8'));
const summary=s=>{console.log(s);if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,s+'\n\n');};
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
async function run() {
  if(process.env.GITHUB_EVENT_NAME!=='workflow_dispatch' || process.env.GITHUB_REF!=='refs/heads/main' || process.env.GITHUB_REPOSITORY!==config.repository) throw new Error('Yayin yalnizca dogru deponun main dalindaki yonetim formundan baslatilabilir.');
  if(process.env.CATALOG_PREVIEW==='true') { summary('Kontroller basarili. Onizleme modu: GitHub ve canli site degistirilmedi.');return; }
  const actor=process.env.GITHUB_ACTOR,actorId=process.env.GITHUB_ACTOR_ID;
  if(!/^[a-zA-Z0-9-]+$/.test(actor||'') || !/^\d+$/.test(actorId||'')) throw new Error('Islemi baslatan GitHub hesabi dogrulanamadi.');
  git('add','--',config.catalogPath);
  if(!git('diff','--cached','--name-only')) { summary('Kayit zaten ayni. Yeni yayin gerekmiyor.');return; }
  git('config','user.name','github-actions[bot]');
  git('config','user.email','41898282+github-actions[bot]@users.noreply.github.com');
  const operation=JSON.parse(process.env.CATALOG_INPUT||'{}').operation;
  git('commit','--author',actor+' <'+actorId+'+'+actor+'@users.noreply.github.com>','-m',(operation==='add'?'Add':'Update')+' catalog entry via management form','-m','Requested by '+actor+'; validated and built before publication.');
  const sha=git('rev-parse','HEAD');
  // Fast-forward only: another edit while building stops publication instead of overwriting it.
  git('push','origin','HEAD:main');
  summary('Icerik kaydedildi: https://github.com/'+config.repository+'/commit/'+sha+'\nVercel yayin sonucu bekleniyor.');
  for(let n=0;n<40;n++) {
    await new Promise(r=>setTimeout(r,15000));
    const response=await fetch('https://api.github.com/repos/'+config.repository+'/commits/'+sha+'/status',{headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});
    if(!response.ok) throw new Error('Kayit gonderildi, yayin durumu okunamadi. GitHub commit ekranindaki Vercel kontrolune bakin.');
    const data=await response.json();
    const states=(data.statuses||[]).filter(s=>/^Vercel(?:\s|$)/i.test(s.context));
    if(states.some(s=>['failure','error'].includes(s.state))) throw new Error('Vercel yayini basarisiz. Onceki siteyi kontrol edin; kayit GitHub gecmisinde duruyor.');
    if(states.length && states.every(s=>s.state==='success')) { summary('Yayin tamamlandi: '+config.siteUrl);return; }
  }
  throw new Error('Icerik GitHuba kaydedildi, ancak Vercel 10 dakika icinde basari bildirmedi. Kaydi tekrar eklemeyin; commit ekranindan yayini kontrol edin.');
}
run().catch(e=>{summary('Islem durdu: '+e.message);process.exitCode=1;});
