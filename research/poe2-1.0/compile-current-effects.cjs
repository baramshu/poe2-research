const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const root=__dirname,m=require('./updates/2026-12-07-entity-migration.json'),rules=require('./effect-rules.cjs'),history=require('./fixtures/patch-history-2026-12-07.json');
const plain=t=>t.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&(?:quot|apos|amp|lt|gt|nbsp);/g,x=>({'&quot;':'"','&apos;':"'",'&amp;':'&','&lt;':'<','&gt;':'>','&nbsp;':' '}[x]));
function otherTier(text,name){
 const family=name.replace(/ (I|II|III)$/,'');if(family===name)return false;
 const prefix=text.split(/\s*:\s*/)[0].slice(0,180),escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return new RegExp(escape(family)+' (I|II|III)\\b','i').test(prefix)&&!new RegExp(escape(name)+'\\b','i').test(prefix);
}
function clean(text){return text.replace(/\bDivine Orbs[^.]*\./g,'').replace(/\b(?:These changes|This change|Existing (?:items|versions)(?: of this Unique)?)[^.]*\./g,'').replace(/\b(?:now|previously)\s+/gi,'').replace(/\bhas been reworked(?: and)?\.?\s*/gi,'').replace(/\bhave been reworked(?: and)?\.?\s*/gi,'').replace(/\s+([.,:])/g,'$1').trim();}
function compile(){
 const entries={};
 for(const e of m.entries){const x=e.after,p=x.patch_1_0,b=e.before,rule=rules[x.en]||rules[b.en];
  const old=b.stats_ko||b.effects_ko||b.stats||b.effects_en||[],oldEnglish=b.stats||b.effects_en||[];
  // Retain only the exact old lines explicitly selected by a reviewed named rule.
  const current=p.current_changes.filter(t=>!otherTier(t,b.en));
  let effects=rule?[...rule.keep.map(i=>old[i]||oldEnglish[i]).filter(Boolean),...rule.add]:current.map(clean).filter(Boolean);
  let coverage=rule&&oldEnglish.length?'reconstructed':'partial',note=coverage==='reconstructed'?'기존에 확보한 효과에 명시된 변경을 합친 잠정 표입니다. 공식 전체 효과표 대조는 대기 중입니다.':'자료에 명시된 효과만 정리했습니다. 전체 효과·미기재 단계별 값은 미확인입니다.';
  let kind=rule?.kind||'unknown',highlights=rule?.highlights||[];
  if(e.collection==='tree_nodes'){
   const text=p.current_changes.join(' ');
   let filter;
   if(/중독 확률 공급 제거/.test(text))filter=s=>!/chance.*poison/i.test(s);
   else if(/실명·혼미 확률 공급 제거/.test(text))filter=s=>!/chance.*(?:blind|daze)/i.test(s);
   else if(/방어구 파괴 공급 제거/.test(text)||x.en==='Armour Break')filter=s=>!/(?:^Break |^Hits Break|^Minions Break|Break Armour|Armour on |Armour equal)/i.test(s);
   if(filter){effects=oldEnglish.filter(filter);coverage='partial';note='남은 기존 속성만 표시합니다. 제거된 공급 효과의 대체 수치는 미확인입니다.';kind='rework';}
   if(/기존 최대 충전\+2/.test(text)){effects=['최대 충전 추가 보너스 없음. 짝 속성의 강화 수치는 미확인.'];coverage='partial';kind='mixed';}
   if(/^\+1 to Maximum/.test(text)){effects=p.current_changes;kind='nerf';highlights=['최대 충전 보너스 +2 → +1'];coverage='reconstructed';}
   if(/^Removed the .*Ascendancy Passive/.test(text)){effects=['1.0 자료 기준 제거된 패시브 · 효과 없음'];kind='nerf';coverage='removed';}
  }
  if(!p.current_changes.length){effects=old.length?old:[b.description||b.definition||'기본 효과 본문 미확보'];coverage='base-unverified';note='이번 언급은 젬링 추가 퀄리티에 한정됩니다. 기본 효과의 1.0 전체 표는 미확인입니다.';}
  if(!effects.length)effects=['확인된 잔존 효과 없음 · 대체 효과 미확인'];
  if(p.current_changes.length&&!current.length){effects=['해당 등급의 1.0 효과 미확인'];coverage='partial';note='연결된 패치 언급은 다른 등급에 관한 내용입니다. 해당 등급에 같은 값을 적용하지 않습니다.';}
  const changes=p.clauses.filter(c=>!(c.section==='s10'&&c.ordinal===81)).map(c=>{const row=history.rows.find(r=>r.section===c.section&&r.ordinal===c.ordinal);a(row,JSON.stringify(c));const text=plain(c.sub?row.subitems[c.sub-1]||row.text:row.text);return otherTier(text,b.en)?{kind:'unknown',text,highlights:['다른 등급의 언급 · 이 항목의 효과로 적용하지 않음']}:{kind,text,highlights};});
  // Synthetic tree edits also retain the actual general clause, with its source position.
  entries[e.id]={effects,coverage,coverage_label:coverage==='reconstructed'?'기존 효과 + 명시 변경 · 잠정':coverage==='removed'?'제거 상태 · 잠정':coverage==='base-unverified'?'기본 효과 미검증 · 퀄리티만 언급':'확인된 효과 범위 · 전체 표 미확인',note,changes:[...new Map(changes.map(c=>[c.text,c])).values()],quality:p.gemling_quality_changes,section:p.clauses[0].section,source:p.source};
 }
 const result={date:'2026-12-07 KST',status:'1.0 잠정 자료 · 공식 패치노트 대기',basis:'PoE2DB 번역 자료를 사용한 잠정 효과 구성.',capture_sha256:m.capture_sha256,entries};
 return require('./official-effects.cjs').apply(result,JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8')),m,{clean,otherTier});
}
if(require.main===module){const file=path.join(root,'data.json'),d=JSON.parse(fs.readFileSync(file));d.effect_review=compile();fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');console.log({effects:Object.keys(d.effect_review.entries).length,coverage:Object.values(d.effect_review.entries).reduce((a,r)=>(a[r.coverage]=(a[r.coverage]||0)+1,a),{})});}
module.exports={compile,clean,otherTier};
