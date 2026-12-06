const fs=require('fs'),path=require('path'),d=require('./data.json'),raw=require('./captures/official-tree-0.5.5.json');
const checked=new Date().toISOString();d.passive_icons=d.passive_icons||{};let added=0,shared=0;
for(const n of d.passive_tree.nodes){const icon=raw.nodes[n.hash]?.icon;if(!n.sprite&&icon){d.media[n.id]={url:'https://cdn.poe2db.tw/image/'+icon.replace(/\.png$/,'.webp'),image_key:icon,origin:'GGG PoE2 0.5.5 icon 경로 → PoE2DB CDN. 개별 로딩 실패 시 준비중 표시.',path_matched_at:checked};added++;}}
for(const a of d.ascendancies)for(const n of a.passives||[]){
 if(n.kind!=='소형')continue;const name=n.en.replace(/ \(upper branch\)$/,'');const candidates=d.passive_tree.nodes.filter(x=>x.en===name&&x.sprite);const keys=[...new Set(candidates.map(x=>JSON.stringify(x.sprite)))];
 if(keys.length===1){d.passive_icons[n.id]={sprite:candidates[0].sprite,image_key:'GGG:'+raw.nodes[candidates[0].hash].icon,origin:'동일 이름의 PoE2 소형 패시브 공용 아이콘 · 효과 데이터와 별도'};shared++;}
}
d.passive_preview_images={
 'ASC02-N01':{url:'https://vaal.tools/images/release-1-0/infiltrator/expert-planning.webp',label:'사전 공개 툴팁',source:'S716'},
 'ASC02-N02':{url:'https://vaal.tools/images/release-1-0/infiltrator/stolen-sight.webp',label:'사전 공개 툴팁',source:'S716'},
 'ASC02-N03':{url:'https://vaal.tools/images/release-1-0/infiltrator/perfect-crime.webp',label:'사전 공개 툴팁',source:'S716'},
 'ASC04-N02':{url:'https://vaal.tools/images/release-1-0/munich/bannerlord.webp',label:'사전 공개 툴팁',source:'S717'}
};
d.ascendancy_tree_images={ASC02:'https://cdn.poe2db.tw/image/1.0.0/Infiltrator2.webp',ASC04:'https://cdn.poe2db.tw/image/1.0.0/knight_v9.webp'};
d.passive_image_review={checked_at:checked,additional_asset_paths:added,shared_preview_icons:shared,specific_preview_images:4,scope:'아이콘은 GGG PoE2 export의 실제 경로를 재사용한다. PoE1 이미지 검색 결과는 제외. 신규 노드의 전체 공개 이미지는 개별 아이콘으로 위장하지 않는다.'};
d.presentation_updated_at=checked;
fs.writeFileSync(path.join(__dirname,'data.json'),JSON.stringify(d,null,2)+'\n');console.log(d.passive_image_review);
