const fs=require('fs'),path=require('path'),d=require('./data.json'),raw=require('./captures/official-tree-0.5.5.json');
const checked=new Date().toISOString();
for(const page of require('./captures/ascendancy-localization-complete.json')){const url='https://poe2db.tw/kr/'+page.name.replaceAll(' ','_');if(!d.sources.some(s=>s.url===url))d.sources.push({id:'S'+(1+Math.max(...d.sources.map(s=>Number(s.id.slice(1))||0))),url,title:page.name+' 한국어 전직 노드',published:'게시·수정일 미표시',source_date:'',date_kind:'동적 문서 · 게시일 미확인',origin:'PoE2DB',access:'본문 표시 텍스트 · 한영 노드 효과 대조',checked,note:'GGG 고정 0.5.5 영문과 일치하는 효과의 한국어 대응. DB 숨김 스탯은 채택하지 않음.'});}
for(const n of d.passive_tree.nodes.filter(n=>n.ascendancy&&n.translation_url))n.translation_source=d.sources.find(s=>s.url===n.translation_url)?.id;
const work={PT27773:['혈기 쇄도 종료 시 혈기 도깨비불 획득','수사슴이 도약 1회당 주는 피해 20% 증폭','수사슴의 도약 1회당 감전 강도 20% 증폭'],PT41751:['연계 획득 시 연계 1 추가 획득','스킬 사용 시 소모한 연계 하나당 현재 에너지 보호막 재충전 지연시간 -0.2초'],PT46070:['4초마다 원시 올빼미 깃털 1개 획득, 최대 3개','구르기 시 올빼미 깃털 1개를 소모하여 원시 하사품 발동','스킬 부여: 원시 하사품'],PT58646:['받는 원소 피해 10% 감폭','명중당할 때마다 가장 높은 원소 피해 유형에 적응','일치하는 적응 하나당 해당 원소 피해 유형의 받는 피해 10% 감폭']};
for(const n of d.passive_tree.nodes.filter(n=>n.ascendancy))if(work[n.id]){n.stats_ko=work[n.id];n.effect_translation='작업 번역 · GGG 0.5.5 영문 기준';}
// Preserve the pinned export as the authority for versioned values and art paths.
d.ascendancy_art={};for(const c of raw.classes)for(const a of c.ascendancies||[])if(a.name&&a.image)d.ascendancy_art[a.name]={url:'https://cdn.poe2db.tw/image/'+a.image.replace(/\.png$/,'.webp'),asset:a.image,source:d.passive_tree.source,commit:d.passive_tree.commit};
const layouts={
 ASC04:{image:'https://vaal.tools/images/release-1-0/knight-ascendancy-tree.webp',source:'S717',positions:{N01:[13.443,66.967,3.443],N02:[21.148,49.180,5.410],N03:[37.869,63.525,3.443],N04:[43.934,59.344,4.918],N05:[13.443,66.967,3.443],N06:[12.705,49.180,4.918],N07:[43.033,18.197,3.443],N08:[54.672,10.410,4.918],N09:[17.377,40.328,3.443],N10:[16.393,29.672,5.410],N11:[30.246,59.590,3.443],N12:[29.426,24.426,4.918],N13:[58.607,63.525,3.443],N14:[51.148,59.180,4.918]}},
 ASC02:{image:'https://vaal.tools/images/release-1-0/infiltrator/tree.webp',source:'S716',positions:{N03:[23.333,12.833,5.5],N04:[58.500,71.917,5.5],N05:[65.167,76.000,5.5],N06:[72.250,80.083,5.5],N07:[14.333,63.583,5.5]}}
};
layouts.ASC04.positions.N01=[22.131,66.885,3.443]; // Banner Duration, not Glory Generation.
const english={ASC04:[
 'Banner Skills have 25% increased Duration.',
 'Choose a Maraketh, Karui, Vaal, Ezomyte or Kalguuran Standard skill.',
 'Companions deal 15% increased Damage.',
 'Grants Skill: Summon Squire.',
 'Skills requiring Glory generate 1 Glory every 2 seconds.',
 "Grants Skill: Liberator’s Chariot.",
 'Empowered Attacks deal 20% increased Damage.',
 'When you become Honourbound, gain a random non-damaging Shrine buff for 20 seconds.',
 'Skills requiring Glory generate 1 Glory every 2 seconds.',
 'Choose: 15% more Damage with a Rare or Unique enemy in Presence and 15% less Damage taken while Surrounded; or swap the two conditions.',
 '15% increased Armour and Evasion Rating.',
 'Grants Honourbound Blade. Gain 5 Valour every 2 seconds with a Rare or Unique enemy in Presence, and per 10 Glory consumed.',
 '8% increased Block chance.',
 'Gain Guard for 4 seconds equal to 25% of Damage Blocked.'
 ],ASC02:[
 '30% increased Cooldown Recovery Rate. Non-Instant Skills have +1 Cooldown Use.',
 'Enemies Blinded by you have 30% reduced Critical Hit Chance. A Blinded enemy in your Presence grants 20% more Accuracy and Evasion, and 30% increased Critical Hit Chance. Blind Magnitude modifiers also affect this buff.',
 'Grants Scapegoat, which creates a Shade when you are Hit. Exact damage sharing and uptime remain unverified in this record.',
 'Black Venom makes Impales Spectral. Extracting them uses Chaos area damage and Neurotoxin.',
 'Grants Dart Traps, releasing poisonous darts when your Hazards detonate.',
 'Runic Ward and a choice of Kalguuran runeforged skills; linked to Body Armour.',
 'Choose Maligaro’s Perfection, Izaro’s Prototype or Cadigan’s Masterwork. The demonstrated Izaro totem repeatedly triggers nearby Hazards; the other rewards remain unverified here.'
 ]};
for(const a of d.ascendancies){if(!layouts[a.id])continue;a.preview_layout={...layouts[a.id],checked_at:checked,basis:'vaal.tools 공개 이미지와 DOM 버튼의 백분율 위치 대조. 연결·포인트 비용 검증 아님.'};for(const [i,n] of a.passives.entries()){n.effect_en=english[a.id][i];n.effect_en_kind='English summary';n.preview_position=layouts[a.id].positions[n.id.split('-')[1]]||null;} }
const oath=d.ascendancies.find(a=>a.id==='ASC04').passives.find(n=>n.en==='Oathsworn');oath.effect='명예의 서약(Honourbound) 상태가 될 때 무작위 비피해 성소 버프를 20초간 획득.';oath.translation='임시 · 공개 툴팁 기준';oath.checked_at=checked;
const term=d.glossary.find(t=>t.id==='asc-'+oath.id.toLowerCase());if(term)term.definition=oath.effect;
d.ascendancy_localization.working_effects=Object.keys(work).length;d.ascendancy_localization.covered_effect_nodes=d.passive_tree.nodes.filter(n=>n.ascendancy&&n.stats.length&&n.stats_ko?.length).length;
if(!d.changelog.some(c=>c.summary.includes('전직 한글 우선')))d.changelog.unshift({date:'2026-12-07',summary:'전직 한글 우선·한영 효과 병기와 전직 원화 배경. 기사 14개·인필트레이터 5개 공개 이미지 위 클릭 선택 추가.'});
d.ascendancy_presentation_updated_at=checked;
fs.writeFileSync(path.join(__dirname,'data.json'),JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify({backgrounds:Object.keys(d.ascendancy_art).length,preview_hotspots:19,working_translations:Object.keys(work).length}));
