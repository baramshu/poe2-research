// Optional research capture; never runs during build or CI. Only public GGG content.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const out=path.resolve(__dirname,'../artifacts/official-1.0');
const manifestUrl='https://pathofexile2.com/internal-api/content/league-announcement';
function asset(file){if(!/^\/dist\/[\w./-]+\.(?:js|json)$/.test(file))throw Error('Unexpected official asset path');return 'https://web.poecdn.com'+file;}
async function capture(url,name){const r=await fetch(url);if(!r.ok)throw Error(r.status+' '+url);const text=await r.text();fs.writeFileSync(path.join(out,name),text);return {url,sha256:crypto.createHash('sha256').update(text).digest('hex'),bytes:Buffer.byteLength(text),text};}
(async()=>{
 fs.mkdirSync(out,{recursive:true});const manifest=await capture(manifestUrl,'ggg-league-content.json'),data=JSON.parse(manifest.text),receipt=[];
 for(const name of ['league-announcement','campaign','classes','conquerors','other']){
  const item=data.components[name];if(!item?.bundle?.lang?.ko_KR)throw Error('Missing official Korean content '+name);
  const [language,module]=await Promise.all([capture(asset(item.bundle.lang.ko_KR),'ggg-'+name+'-ko.json'),capture(asset(item.bundle.file),'ggg-'+name+'.js')]);
  const entries=Object.values(JSON.parse(language.text).translations['']),prose=entries.filter(x=>x.msgid.length>60);
  const used=prose.filter(x=>module.text.includes(x.msgid)||module.text.includes(JSON.stringify(x.msgid).slice(1,-1))).length;
  if(used!==prose.length)throw Error('Unmatched official template prose '+name);
  receipt.push({component:name,language:{url:language.url,sha256:language.sha256},module:{url:module.url,sha256:module.sha256},entries:entries.length,prose:prose.length,matched:used});
 }
 const result={captured_at:new Date().toISOString(),manifest:{url:manifestUrl,sha256:manifest.sha256},components:receipt};
 fs.writeFileSync(path.join(out,'receipt.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({components:receipt.length,prose:receipt.reduce((n,r)=>n+r.prose,0),receipt:'artifacts/official-1.0/receipt.json'}));
})().catch(e=>{console.error(e.message);process.exitCode=1;});
