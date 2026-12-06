const fs=require('fs'),path=require('path'),d=require('./data.json'),raw=require('./captures/ascendancy-localization-complete.json'),parse=require('./parse-ascendancy-web.cjs');
const norm=s=>s.replace(/<[^>]*>/g,'').replace(/[{}]/g,'').replace(/\b(Slots|Points|Charges)\b/g,x=>x.slice(0,-1)).replace(/[^\p{L}\p{N}%+.-]/gu,'').toLowerCase();
const dict=[];
for(const page of raw){const parts=page.r.content.filter(c=>c.type==='text').map(c=>c.text).join('\n').split(/\n-{10,}\n/);if(parts.length!==2)continue;const [ko,en]=parts.map(text=>parse({content:[{type:'text',text}]}));for(const n of en){const k=ko.find(k=>k.ref===n.ref);if(!k)continue;dict.push({owner:page.name,en:n.name,ko:k.name,enStats:n.stats,koStats:k.stats,url:'https://poe2db.tw/kr/'+page.name.replaceAll(' ','_')});}}
let named=0,effects=0;const missing=[];
for(const n of d.passive_tree.nodes.filter(n=>n.ascendancy)){
 const candidates=dict.filter(t=>norm(t.en)===norm(n.en));const exact=candidates.find(t=>norm(t.enStats.join(' '))===norm(n.stats.join(' '))&&t.koStats.length===t.enStats.length)||candidates.find(t=>norm(t.enStats.join(' '))===norm(n.stats.join(' ')));
 const t=exact||candidates.find(t=>t.owner===n.ascendancy)||candidates[0];if(t){n.ko=t.ko;n.translation='PoE2DB 한국어';n.translation_url=t.url;named++;}
 const lines=n.stats.flatMap(s=>s.split('\n')),translated=lines.map(s=>{for(const c of candidates){const idx=c.enStats.findIndex(x=>norm(x)===norm(s));if(idx>=0&&c.koStats.length===c.enStats.length)return c.koStats[idx];}return null;});
 if(translated.every(Boolean)&&translated.length){n.stats_ko=translated;effects++;}else if(!n.stats.length)n.stats_ko=[];else missing.push({id:n.id,en:n.en,stats:n.stats,db:t?.enStats,ko:t?.koStats});
}
d.ascendancy_localization={checked_at:new Date().toISOString(),source:'PoE2DB 한국어/영어 전직 페이지 대조',names:named,effects,missing:missing.length,note:'고정 GGG 영문 효과와 DB 영문이 일치하는 경우에만 한국어 효과 대응. 원문 수치·조건은 영문 보존.'};
fs.writeFileSync(path.join(__dirname,'data.json'),JSON.stringify(d,null,2)+'\n');fs.writeFileSync(path.join(__dirname,'captures/ascendancy-localization-unmatched.json'),JSON.stringify(missing,null,2));console.log(JSON.stringify(d.ascendancy_localization));console.log(JSON.stringify(missing));
