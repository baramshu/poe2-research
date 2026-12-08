// Reading metadata only. Official text/IDs/order remain in patch_notes.notes.
function build(d){
 const kinds={};const add=(id,kind)=>{if(!id)return;const k={buff:'buff',nerf:'nerf',mixed:'mixed',rework:'change',unknown:'change'}[kind]||'change';(kinds[id]??=[]).push(k);};
 for(const e of Object.values(d.effect_review?.entries||{}))for(const c of e.changes||[])add(c.block_id,c.kind);
 for(const e of Object.values(d.ascendancy_panels?.overrides||{}))for(const id of e.patch_blocks||[])add(id,e.kind);
 for(const [id,values]of Object.entries(kinds))kinds[id]=[...new Set(values)];
 const views={},terms=d.ascendancy_panels?.terms||[],term=en=>'t:'+terms.find(t=>t.en.toLowerCase()===en.toLowerCase())?.id;
 for(const a of d.ascendancies.filter(a=>a.preview_sheets?.length))for(const [sheetIndex,s]of a.preview_sheets.entries()){
  const spots=Object.entries(s.positions).map(([id,[x,y,w]])=>({ref:'e:'+id,rect:[x-w/2,y-2,w,4],label:a.passives.find(n=>n.id===id).ko})),g=d.ascendancy_panels.public_diagrams?.[a.id];
  if(g)for(const [id,p]of Object.entries(g.positions)){let [x,y]=p;if(a.id==='ASC01'&&sheetIndex===0){x-=54;y+=84;}if(a.id==='ASC02'&&sheetIndex===1){x-=63;y+=98;}spots.push({ref:'e:'+id,rect:[x/18-1.2,y/10.125-2.1,2.4,4.2],label:a.passives.find(n=>n.id===id).ko,node:true});}
  if(a.id==='ASC01'&&sheetIndex===0)spots.push({ref:'e:ASC01-N04',rect:[69.2,43,2.4,4.2],label:'덧없는 음영',node:true});
  const extra={
   'ASC01:0':[['Reaper\'s Touch',[4.2,7.4,15.6,16]],['Killstreak',[4.4,48,15.7,37]],['Necrotic Poison',[80.1,7.4,15.7,17.7]]],
   'ASC01:1':[['Darkness',[55.1,75.4,15.6,16]],['Shadowcloak',[73,75.4,15.5,13]]],
   'ASC02:0':[['Stolen Sight',[8.6,23.6,15.7,16.3]],['Neurotoxin',[75.7,42.3,15.7,35]],['Spectral Impale',[75.7,80.1,15.7,13.2]]]
  }[a.id+':'+sheetIndex]||[];
  for(const [en,rect]of extra){const ref=term(en);if(!ref.endsWith('undefined'))spots.push({ref,rect,label:terms.find(t=>'t:'+t.id===ref).ko});}
  // Granted skill boxes in the same official image; no third-party popup text.
  const grants={
   'ASC01:0':[['ASC01-N06',0,[70.9,57.7,25,35.2]]],
   'ASC01:1':[['ASC01-N07',0,[5.4,8.7,25,48.2]],['ASC01-N08',0,[69.7,9.8,25,43.6]]],
   'ASC02:0':[['ASC02-N03',0,[8.6,67,25,26.2]]],
   'ASC02:1':[['ASC02-N07',0,[5.1,2.8,25,40]],['ASC02-N07',1,[5.1,58,25,39]],['ASC02-N07',2,[32.2,2.8,25,23]],['ASC02-N05',0,[69.8,30.2,25,30]]],
   'ASC04:0':[['ASC04-N12',0,[5.3,3.8,25,26]],['ASC04-N06',0,[5.3,51.3,25,45]],['ASC04-N04',0,[69.7,43.7,25,46]]],
   'ASC04:1':[['ASC04-N02',0,[4.1,5.7,25,32]],['ASC04-N02',1,[4.1,42.3,25,29]],['ASC04-N02',2,[70.9,5.7,25,27]],['ASC04-N02',3,[70.9,36.1,25,26]],['ASC04-N02',4,[70.9,65.7,25,28.5]]]
  }[a.id+':'+sheetIndex]||[];
  for(const [id,i,rect]of grants){const skill=a.passives.find(n=>n.id===id)?.granted_skills?.[i];if(skill)spots.push({ref:'g:'+id+':'+i,rect,label:skill.ko||skill.en});}
  views[s.image]={source:s.source,owner:a.ko,spots};
 }
 return {kinds,views};
}
module.exports={build};
