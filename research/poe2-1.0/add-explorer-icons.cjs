const fs=require('fs'),path=require('path'),d=require('./data.json'),icons=require('./captures/explorer-icon-map.json');
const checked=new Date().toISOString();
for(const x of d.gem_index){const skill=icons.skills[x.en],support=icons.supports[x.en],url=skill?'https://cdn.poe2db.tw/image/Art/2DArt/SkillIcons/'+skill+'.webp':support?'https://cdn.poe2db.tw/image/Art/2DArt/SkillIcons/Support/'+support+'.webp':'';if(url)d.media[x.id]={url,checked_at:checked,origin:'PoE2DB 일반 젬 목록 img src · 효과 버전 검수와 별도'};}
fs.writeFileSync(path.join(__dirname,'data.json'),JSON.stringify(d,null,2)+'\n');
