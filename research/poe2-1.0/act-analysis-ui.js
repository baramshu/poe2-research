(()=>{'use strict';
 const byId=id=>document.getElementById(id),el=byId('act-analysis-config');if(!el)return;
 const cfg=JSON.parse(el.textContent),fields=['q','class','asc','stage','kind','version','common'];
 const input=k=>byId('act-'+k);
 function run(){
  const f={q:input('q').value,className:input('class').value,asc:input('asc').value,act:input('stage').value,kind:input('kind').value,version:input('version').value,common:input('common').checked};let count=0,stages=0;
  for(const g of cfg.guides){const match=ActAnalysis.matches(g,f,cfg.ascendancies);byId(g.id).hidden=!match;if(match)count++;
   for(const s of g.stages){const visible=match&&(!f.act||s.act_ids.includes(f.act));byId(s.id).hidden=!visible;if(visible)stages++;}
  }
  byId('act-count').textContent=count+' / '+cfg.guides.length+'개 분석 · '+stages+'개 레벨 구간';byId('act-empty').hidden=count>0;
 }
 function syncClass(){for(const o of input('asc').options){const a=cfg.ascendancies.find(a=>a.id===o.value);o.hidden=!!(a&&input('class').value&&a.class_en!==input('class').value);o.disabled=o.hidden;}}
 function reset(){for(const k of fields){if(k==='common')input(k).checked=true;else input(k).value=k==='version'?(cfg.guides[0]?.version||''):'';}syncClass();run();}
 for(const k of fields)input(k).addEventListener('input',()=>{
  if(k==='class'){input('asc').value='';syncClass();}
  if(k==='asc'&&input('asc').value){input('class').value=cfg.ascendancies.find(a=>a.id===input('asc').value).class_en;syncClass();}
  run();
 });
 byId('act-reset').addEventListener('click',reset);
 function reveal(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}if(cfg.guides.some(g=>g.id===id||g.stages.some(s=>s.id===id))){reset();byId(id)?.scrollIntoView({block:'start'});}}
 window.addEventListener('hashchange',reveal);run();reveal();
})();
