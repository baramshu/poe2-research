(function(root){
 'use strict';
 function matches(g,f,ascendancies){
  if(g.shared&&!f.common)return false;
  if(f.className&&g.class_en!==f.className)return false;
  if(f.asc){
   const a=ascendancies.find(x=>x.id===f.asc);
   if(!a||g.class_en!==a.class_en)return false;
   if(!g.ascendancies.includes(f.asc)&&!(f.common&&g.shared))return false;
  }
  if(f.version&&g.version!==f.version)return false;
  if(f.kind&&!g.kinds.includes(f.kind))return false;
  if(f.act&&!g.stages.some(s=>s.act_ids.includes(f.act)))return false;
  return (f.q||'').toLocaleLowerCase().trim().split(/\s+/).filter(Boolean).every(w=>g.search.includes(w));
 }
 const api={matches};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.ActAnalysis=api;
})(typeof globalThis==='object'?globalThis:this);
