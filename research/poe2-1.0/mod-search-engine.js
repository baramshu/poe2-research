(function(root){
 const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[_%+\-]/g,' ').replace(/\s+/g,' ').trim();
 const aliases=[['strength','힘'],['dexterity','민첩'],['intelligence','지능'],['life','생명력'],['mana','마나'],['energy shield','에너지 보호막','energy_shield'],['fire','화염'],['cold','냉기'],['lightning','번개'],['chaos','카오스'],['resistance','저항'],['critical','치명타'],['attack','공격'],['spell','주문'],['speed','속도'],['physical','물리'],['damage','피해'],['armour','방어도'],['evasion','회피'],['spirit','정신력']];
 function inRange(range,min,max){
  if(range==='#')return true;
  const r=range.split('|');if(r.length===1)return Number(r[0])===min&&min===max;
  return r.length===2&&min>=(r[0]==='#'?-Infinity:Number(r[0]))&&max<=(r[1]==='#'?Infinity:Number(r[1]));
 }
 function statText(stat,templates={}){
  const variant=(templates[stat.id]||[]).find(v=>inRange(v.range,stat.min,stat.max)&&/\{0(?::\+?d)?\}/.test(v.text)&&!v.text.replace(/\{0(?::\+?d)?\}/g,'').includes('{'));
  const range=stat.min===stat.max?String(stat.min):`(${stat.min}–${stat.max})`;
  if(!variant)return `${stat.id}: ${range}`;
  return variant.text.replace(/\[([^\]]+)\]/g,(_,s)=>s.split('|').at(-1)).replace(/\{0(?::(\+)?d)?\}/g,(_,plus)=>(plus&&stat.min>=0?'+':'')+range);
 }
 const cache=new WeakMap();
 function index(dataset){if(cache.has(dataset))return cache.get(dataset);const rows=dataset.mods.map(m=>{
  const effects=m.stats.map(s=>statText(s,dataset.templates));let text=normalize([m.id,m.name,...effects,...m.stats.map(s=>s.id)].join(' '));
  for(const terms of aliases)if(terms.some(s=>text.includes(normalize(s))))text+=' '+terms.map(normalize).join(' ');
  return {...m,effects,text};
 });cache.set(dataset,rows);return rows;}
 function search(dataset,{version,query='',kind='',maxLevel='',stat=''}={}){
  if(dataset.game!=='poe2'||dataset.version!==version)return [];
  const words=normalize(query).split(' ').filter(Boolean);
  return index(dataset).filter(m=>(!kind||m.kind===kind)&&(maxLevel===''||Number.isInteger(m.level)&&m.level<=Number(maxLevel))&&(!stat||m.stats.some(s=>s.id===stat))&&words.every(w=>m.text.includes(w))).sort((a,b)=>a.family.localeCompare(b.family,undefined,{numeric:true})||b.level-a.level||a.id.localeCompare(b.id));
 }
 root.PoE2Mods={normalize,statText,search};
})(typeof window!=='undefined'?window:globalThis);
