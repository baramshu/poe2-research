// Explicit public-source capture for the 1.0 class review; never runs in CI.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),a=require('node:assert/strict');
const dir=path.resolve(__dirname,'../artifacts/ascendancy-1.0-2026-12-08'),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
async function get(url,name){const r=await fetch(url,{signal:AbortSignal.timeout(30000)});a(r.ok,r.status+' '+url);const text=await r.text();fs.writeFileSync(path.join(dir,name),text);return {url,sha256:hash(text),text};}
async function main(){fs.mkdirSync(dir,{recursive:true});const p=await get('https://pathofexile2.com/internal-api/community/posts/683','post-683.json'),data=JSON.parse(p.text).data;a(data.author.staff&&data.type==='patch_notes'&&data.locale==='en_US');const images=[];function visit(n){if(n.type==='image')images.push(n.attrs);for(const child of n.content||[])visit(child);}visit(data.content);
 const m=await get('https://pathofexile2.com/internal-api/content/league-announcement','manifest.json'),manifest=JSON.parse(m.text),c=manifest.components.classes;function asset(s){a.match(s,/^\/dist\/[\w./-]+\.(?:json|js)$/);return 'https://web.poecdn.com'+s;}
 const [module,ko]=await Promise.all([get(asset(c.bundle.file),'classes.js'),get(asset(c.bundle.lang.ko_KR),'classes-ko.json')]);
 const receipt={checked_at:new Date().toISOString(),post:{url:p.url,sha256:p.sha256,content_sha256:hash(JSON.stringify(data.content))},module:{url:module.url,sha256:module.sha256},korean:{url:ko.url,sha256:ko.sha256},images};fs.writeFileSync(path.join(dir,'receipt.json'),JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
