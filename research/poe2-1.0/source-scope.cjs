const fs=require('fs'),path=require('path');
const forbiddenHosts=['poedb.tw','poewiki.net','pathofexile.fandom.com','poecurrency.com'];
function inspectUrl(url){
 let u;try{u=new URL(url);}catch{return '';}
 if(forbiddenHosts.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))return 'PoE1 전용 또는 PoE1 자료 혼입 위험 출처';
 if(u.hostname==='github.com'&&/^\/(?:grindinggear\/skilltree-export|PathOfBuildingCommunity\/PathOfBuilding)(?:\/|$)/i.test(u.pathname))return 'PoE1 트리 또는 PoB 저장소';
 if(u.hostname==='mobalytics.gg'&&/^\/poe(?:\/|$)/.test(u.pathname))return 'Mobalytics PoE1 경로';
 if(u.hostname==='maxroll.gg'&&/^\/poe(?:\/|$)/.test(u.pathname))return 'Maxroll PoE1 경로';
 return '';
}
function audit(d){
 const findings=[];for(const s of d.sources){const reason=inspectUrl(s.url);if(reason||s.game==='poe1')findings.push({kind:'source',id:s.id,url:s.url,reason:reason||'PoE1 명시'});}
 for(const [id,m]of Object.entries(d.media||{})){const reason=inspectUrl(m.url);if(reason)findings.push({kind:'image',id,url:m.url,reason});}
 const walk=(value,where)=>{if(typeof value==='string'){for(const match of value.matchAll(/https?:\/\/[^\s"'<>]+/g)){const reason=inspectUrl(match[0]);if(reason&&!findings.some(x=>x.url===match[0]))findings.push({kind:'embedded_url',id:where,url:match[0],reason});}}else if(value&&typeof value==='object')for(const [key,child]of Object.entries(value))walk(child,where+'.'+key);};walk(d,'data');
 const primary=d.sources.filter(s=>/^(https:\/\/)?(?:www\.)?(poe2db\.tw|poe2wiki\.net|poe2source\.com|pathofexile2\.com|poe2k\.com)\//i.test(s.url)||/github\.com\/grindinggear\/poe2-skilltree-export\//i.test(s.url));
 const shared=d.sources.filter(s=>/youtube\.com|youtu\.be|pathofexile\.com|poe\.kakaogames\.com|fubgun\.com/.test(s.url)).map(s=>({id:s.id,url:s.url,title:s.title,access:s.access,review:'공유 도메인 · 기존 접근 기록 보존. 신규 효과 채택 시 본문·게임명·버전 확인 필요.'}));
 return {checked_at:new Date().toISOString(),source_count:d.sources.length,image_count:Object.keys(d.media||{}).length,poe1_findings:findings,direct_poe2_sources:primary.length,shared_domain_review:shared,limits:'도메인·경로·원장 provenance·공식 PoE2 트리 저장소의 경계를 검사했다. 모든 영상 전체와 모든 수치의 재검수를 뜻하지 않음.'};
}
function assertPoe2Scope(d){const r=audit(d);if(r.poe1_findings.length)throw Error('PoE1 source blocked: '+JSON.stringify(r.poe1_findings));return r;}
module.exports={inspectUrl,audit,assertPoe2Scope};
if(require.main===module){const d=require('./data.json'),r=assertPoe2Scope(d);fs.writeFileSync(path.join(__dirname,'poe2-source-audit.json'),JSON.stringify(r,null,2)+'\n');console.log(JSON.stringify({sources:r.source_count,images:r.image_count,poe1_findings:r.poe1_findings.length,shared_domains:r.shared_domain_review.length}));}
