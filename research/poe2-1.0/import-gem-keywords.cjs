const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=__dirname,cap=path.join(root,'captures'),d=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const checked=new Date().toISOString();
function read(lang,kind){
 const lines=new Map();
 for(const file of fs.readdirSync(cap).filter(n=>n.startsWith(`keyword-list-${lang}-${kind}`)&&n.endsWith('.json'))){
  const r=JSON.parse(fs.readFileSync(path.join(cap,file),'utf8'));
  for(const c of r.content||[])for(const m of (c.text||'').matchAll(/^L(\d+): ?(.*)$/gm)){
   const n=+m[1];if(lines.has(n))assert.equal(lines.get(n),m[2],`conflicting line ${file}:${n}`);lines.set(n,m[2]);
  }
 }
 const sorted=[...lines].sort((a,b)=>a[0]-b[0]),end=sorted.find(([n,s])=>n>5&&s.startsWith('#####'))[0];
 for(let n=0;n<end;n++)assert(lines.has(n),`missing ${lang}/${kind}:${n}`);
 let group='';const rows=[];
 for(const [line,s]of sorted.filter(([n])=>n<end)){
  const m=s.match(/^\s*\| (.+?) \((\d+)\)(.+)$/);
  if(m)rows.push({name:m[1],tier:+m[2],tags:m[3].split(',').map(s=>s.trim()),group,line});
  else if(/^\s*\| [^|]+$/.test(s))group=s.replace(/^\s*\| /,'');
 }
 return {rows,end,declared:+lines.get(1).match(/\/(\d+)/)[1]};
}
const tags=new Map(),gems=[],coverage=[];
for(const kind of ['Skill_Gems','Support_Gems']){
 const en=read('us',kind),ko=read('kr',kind);assert.equal(en.rows.length,ko.rows.length);
 let next=Math.max(...d.sources.map(s=>+s.id.slice(1)))+1;const sourceIds=[];
 for(const lang of ['us','kr']){
  const url=`https://poe2db.tw/${lang}/${kind}`;let s=d.sources.find(s=>s.url===url);
  if(!s){s={id:'S'+next++,url,title:`PoE2DB ${lang} ${kind} 젬 태그 목록`,published:'게시·수정일 미표시',source_date:'',date_kind:'동적 DB · 게시일 미확인',origin:'PoE2DB-gem-tag-snapshot'};d.sources.push(s);}
  s.checked=checked;s.access='목록 상단 이름·태그 행 전수 수집';s.note=`태그 목록 ${lang==='us'?en.end:ko.end}줄 확보. 효과·수치·최종 1.0 적용은 별도 검수. 같은 이름의 부여 스킬·구버전과 합치지 않음.`;sourceIds.push(s.id);
 }
 const seen=new Map();
 for(let i=0;i<en.rows.length;i++){
  const a=en.rows[i],b=ko.rows[i];assert.equal(a.tier,b.tier);assert.equal(a.tags.length,b.tags.length,`tag count ${a.name}`);
  a.tags.forEach((t,j)=>{if(tags.has(t))assert.equal(tags.get(t),b.tags[j],`translation alignment ${a.name}/${t}`);tags.set(t,b.tags[j]);});
  const key=a.name+'|'+a.tags.join(',');
  if(seen.has(key)){seen.get(key).groups.push(a.group);continue;}
  const x={id:'GK'+String(gems.length+1).padStart(4,'0'),en:a.name,ko:b.name,kind:kind==='Support_Gems'?'보조 젬':'스킬',tags:a.tags,groups:[a.group],tier:a.tier,url:`https://poe2db.tw/us/${a.name.replaceAll("'",'').replaceAll(' ','_')}`,checked_at:checked,sources:sourceIds,status:'일반 DB 태그 · 버전 미확정',line_en:a.line,line_ko:b.line};gems.push(x);seen.set(key,x);
 }
 coverage.push({kind,declared:en.declared,rows:en.rows.length,unique_name_tag_rows:seen.size,lines_en:en.end,lines_ko:ko.end,missing_lines:0});
}
d.gem_tags=[...tags].map(([en,ko])=>({id:en,en,ko,translation:'DB 한국어 목록',aliases:en==='AoE'?['범위','Area of Effect']:en==='Persistent'?['지속']:[]}));
d.gem_index=gems;d.gem_keyword_review={checked_at:checked,coverage,scope:'일반 DB의 표시 태그만 수집. 태그는 보조 적용 판정·피해 배율 검증을 대신하지 않음. 1.0 프리뷰와 같은 이름이어도 분리.',keywords_url:'https://poe2db.tw/kr/Keywords'};
d.presentation_updated_at=checked;
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');
console.log(JSON.stringify({tags:d.gem_tags.length,gems:gems.length,coverage},null,2));
