const fs=require('fs'),path=require('path'),root=__dirname,cap=path.join(root,'captures');
const d=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8')),notes=require('./db-notes.json'),checked='2026-12-03 KST';
const snapshot=path.join(root,'snapshots/data-before-poe2db-2026-12-03.json');if(!fs.existsSync(snapshot))fs.writeFileSync(snapshot,JSON.stringify(d,null,2));
const clean=s=>s.replace(/【\d+†([^†】]+)(?:†[^】]+)?】/g,'$1').replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').trim();
const pages=new Map();
for(const file of fs.readdirSync(cap).filter(n=>n.startsWith('db-')&&n.endsWith('.json'))){const r=JSON.parse(fs.readFileSync(path.join(cap,file),'utf8'));for(const c of r.content||[])if(c.text)for(const text of c.text.split(/\n-{10,}\n/)){
 const rawUrl=text.match(/^[^\n]+ \((https?:[^)]+)\)/)?.[1]||text.match(/URL (https?:\S+)/)?.[1];if(!rawUrl)continue;const url=decodeURI(rawUrl);
 const lines=[...text.matchAll(/^L(\d+): ?(.*)$/gm)].map(m=>({n:+m[1],text:m[2]}));const p={url,title:text.split('\n')[0].replace(/ \(https?:[^)]+\)$/,''),ref:text.match(/【(turn\w+)】/)?.[1]||'',lines,total_lines:+(text.match(/Total lines: (\d+)/)?.[1]||0),error:text.includes('not accessible via this tool')};
 const old=pages.get(url);if(!old||old.error&&!p.error||p.lines.length>old.lines.length)pages.set(url,p);
}}
let next=Math.max(...d.sources.map(s=>+s.id.slice(1)))+1;
function source(url,title,origin='PoE2DB-live-snapshot'){
 let s=d.sources.find(s=>s.url===url);const p=pages.get(url);if(!s){s={id:'S'+next++,url,title:title||p?.title||url,published:'게시·수정일 미표시',source_date:'',date_kind:'게시·수정일 미확인',origin,access:'',note:'',checked};d.sources.push(s);}
 s.checked=checked;s.access=p?.error?'접근 실패':p?'본문 또는 목록의 표시 텍스트':'검색 색인 또는 별도 기록';s.note=p?`확보 ${p.lines.length}/${p.total_lines||'?'}줄. ${p.error?'본문 미확보.':p.lines.length<p.total_lines?'페이지 일부만 반환되어 전체 본문 검수 완료를 뜻하지 않음.':'반환 텍스트 전체 확보; 이미지 픽셀 검수와 다름.'} DB 표시는 최종 게임 적용·실측 확인과 구분.`:'출처별 확보 범위는 검수 기록 참조.';s.capture_ref=p?.ref||'';return s.id;
}
const indexEn=source('https://poe2db.tw/us/Unique_item','PoE2DB 영문 고유 전체 목록'),indexKr=source('https://poe2db.tw/kr/Unique_item','PoE2DB 한국어 고유 전체 목록'),hub=source('https://poe2db.tw/us/','PoE2DB 1.0 허브'),newIndex=source('https://poe2db.tw/us/Conquerors_of_Wraeclast_uniques','PoE2DB 1.0 신규 고유 목록'),gemIndex=source('https://poe2db.tw/us/Conquerors_of_Wraeclast_gems','PoE2DB 1.0 공개 젬 목록'),currencyIndex=source('https://poe2db.tw/us/Conquerors_of_Wraeclast_items','PoE2DB 신규 제작 재료 6종');
// These two list captures cover every numbered line, rather than a sample.
for(const [id,lang,count] of [[indexEn,'us',8090],[indexKr,'kr',8213]]){const s=d.sources.find(s=>s.id===id);s.access='목록 텍스트 전수 수집';s.note=`여러 구간을 합쳐 ${count}줄 전부 확보. 중복 줄은 줄 번호로 제거. 일반 447개 항목과 재배 48개 변형. ${lang} 목록에는 1.0 예고 전사와 이전 DB가 혼재하므로 일괄 1.0 확정 판정 금지.`;}
const bySlug=n=>'https://poe2db.tw/us/'+n.replaceAll("'",'').replaceAll(' ','_');
const changed=Object.keys(notes.unique_notes).slice(0,13),newNames=Object.keys(notes.unique_notes).slice(13);
let uniques=require('./captures/unique-inventory.json').map(r=>{
 const p=pages.get(r.url),note=notes.unique_notes[r.en],krPage=pages.get(r.url.replace('/us/','/kr/')),krTitle=krPage?.lines.find(l=>/^### /.test(l.text))?.text.slice(4),ko=note?.[0]||r.ko;
 const effects=r.lines.filter(s=>!/^Requires:|^Armour:|^Evasion Rating:|^Energy Shield:|^Quality:|^Base Movement Speed:|^Block chance:/.test(s));
 return {id:r.id,en:r.en,ko,base:r.header.startsWith(r.en+' ')?r.header.slice(r.en.length+1):r.base,category:r.category,translation:note?(/[가-힣]/.test(krTitle||'')?'DB 한국어':'임시'):'DB 한국어 목록',change:changed.includes(r.en)?'1.0 변경 공개':newNames.includes(r.en)?'1.0 신규 목록':'일반 DB · 버전 미확정',status:changed.includes(r.en)?'목록·개별 불일치':newNames.includes(r.en)?'공개 자료 · 잠정':'목록 수집 · 개별 점검',version:p?.lines.find(l=>/^Version \d/.test(l.text))?.text||'버전 라벨 미확인',description:note?.[1]||'일반 목록에 표시된 효과를 수집했다. 개별 페이지의 최신 적용 여부와 최종 1.0 변경은 별도 판정한다.',limits:note?.[2]||'이전 DB·드롭 금지·레거시·숨김 데이터가 포함될 수 있으며 1.0에서 그대로 유지된다는 뜻이 아니다.',effects_en:effects,effects_ko:r.ko_lines.filter(s=>!/^요구 사항:|^Requires:|^Armour:|^Evasion Rating:|^Energy Shield:|^Quality:|^Base Movement Speed:|^Block chance:/.test(s)),requirements:r.lines.find(s=>s.startsWith('Requires:'))||'',granted_skills:effects.filter(s=>/^Grants Skill:/.test(s)).map(s=>s.replace(/^Grants Skill: /,'')),individual_access:p?.error?'접근 실패':p?'본문 표시 확인':'미확보',individual_complete:!!p&&!p.error&&p.lines.length===p.total_lines,information_date:'2026-12-03',date_basis:'동적 DB 열람 스냅샷 · 원문 게시일/실제 패치일 아님',checked_at:checked,sources:[source(r.url),indexEn,indexKr,...(krPage?[source(krPage.url)]:[])]};
});
const previewPage=pages.get('https://poe2db.tw/us/Conquerors_of_Wraeclast_uniques');
const previewLines=previewPage.lines.filter(l=>l.n>=152&&l.n<576);
for(const name of [...changed,...newNames])if(!uniques.some(u=>u.en===name)){
 const p=pages.get(bySlug(name)),n=notes.unique_notes[name],begin=previewLines.findIndex(l=>clean(l.text).startsWith(name+' ')),following=previewLines.slice(begin+1),end=following.findIndex(l=>/Image:/.test(l.text));const block=begin>=0?following.slice(0,end>=0?end:following.length):[];
 uniques.push({id:'U'+String(uniques.length+1).padStart(3,'0'),en:name,ko:n[0],base:begin>=0?clean(previewLines[begin].text).slice(name.length).trim():clean(p?.lines.find(l=>l.text==='BaseType')?.text||''),category:clean(block.find(l=>l.text)?.text||'기반 확인 필요'),translation:/[가-힣]/.test(pages.get(bySlug(name).replace('/us/','/kr/'))?.lines.find(l=>/^### /.test(l.text))?.text||'')?'DB 한국어':'임시',change:changed.includes(name)?'1.0 변경 공개':'1.0 신규 목록',status:changed.includes(name)?'일반 목록 누락':'공개 자료 · 잠정',version:p?.lines.find(l=>/^Version \d/.test(l.text))?.text||'버전 라벨 미확인',description:n[1],limits:n[2],effects_en:[],effects_ko:[],requirements:'',granted_skills:[],individual_access:p?.error?'접근 실패':p?'본문 표시 확인':'미확보',individual_complete:!!p&&!p.error&&p.lines.length===p.total_lines,information_date:'2026-12-03',date_basis:'동적 DB 열람 스냅샷 · 최종 출시 수치 아님',checked_at:checked,sources:[source(bySlug(name)),newIndex,hub]});
}
// Cultivated variants are a separate population, never counted as 48 new uniques.
const allNames=[...new Set([...uniques.map(u=>u.en),...fs.readdirSync(path.join(root,'../../PoB2-v0.23.1/Data/Uniques')).filter(f=>f.endsWith('.lua')).flatMap(f=>[...fs.readFileSync(path.join(root,'../../PoB2-v0.23.1/Data/Uniques',f),'utf8').matchAll(/\[\[\s*\n([^\n]+)\n/g)].map(m=>m[1].trim()))])];
const cultivatedLines=require('./captures/unique-lines-us.json').filter(([n,s])=>n>7154&&n<8063&&s),starts=cultivatedLines.flatMap(([n,s],i)=>allNames.includes(clean(s))?[i]:[]);
const cultivated=starts.map((j,k)=>{const name=clean(cultivatedLines[j][1]),base=uniques.find(u=>u.en===name);return {id:'CV'+String(k+1).padStart(2,'0'),en:name,ko:base?.ko||name,category:'재배 변형',change:'재배 변형 · 신규 개수 제외',status:'일반 DB · 버전 미확정',description:'재배 목록의 변형 효과. 기본 고유 아이템과 옵션을 합산하지 않는다.',limits:'최종 1.0 재배 데이터는 확인하지 못했다.',effects_en:cultivatedLines.slice(j+1,starts[k+1]??cultivatedLines.length).filter(([,s])=>!s.startsWith('#####')&&!s.startsWith('[Input]')&&!/^(?:【\d+†)?Image/.test(s)).map(([,s])=>clean(s)),effects_ko:[],information_date:'2026-12-03',checked_at:checked,sources:[base?.sources[0]||indexEn,indexEn,indexKr]};});
d.uniques=uniques;d.cultivated=cultivated;
for(const u of uniques.filter(u=>!u.effects_en.length)){
 const begin=previewLines.findIndex(l=>clean(l.text).startsWith(u.en+' '));if(begin<0)continue;
 const a=previewLines.slice(begin+1),end=a.findIndex(l=>/Image:/.test(l.text)||newNames.some(name=>clean(l.text).startsWith(name+' '))),block=a.slice(0,end>=0?end:a.length).filter(l=>l.text).map(l=>clean(l.text).replace(/^Image /,''));
 u.effects_en=block.slice(1).filter(s=>!/^Physical Damage:|^Fire Damage:|^Chaos Damage:|^Cold Damage:|^Critical Hit Chance:|^Attacks per Second:|^Armour:|^Evasion Rating:|^Requires:/.test(s));u.granted_skills=u.effects_en.filter(s=>/^Grants Skill:/.test(s)).map(s=>s.replace(/^Grants Skill: /,''));u.requirements=block.find(s=>s.startsWith('Requires:'))||'';
}
// Enumerate the hub's complete currency/skill/support population, including stubs.
const hp=pages.get('https://poe2db.tw/us/');const links=hp.lines.flatMap(l=>{const m=l.text.match(/^\s*\* 【\d+†([^†】]+)】/);return m&&l.n>=59&&l.n<=147?[{line:l.n,name:m[1]}]:[];});
function access(p){if(!p||p.error)return '접근 실패';if(p.lines.some(l=>l.text.includes('[DNT-UNUSED]')))return '미사용 데이터 혼재';if(p.total_lines<=35)return p.lines.some(l=>l.text.includes('†Image'))?'이미지·빈 본문':'빈 본문';return '본문 일부 또는 전체';}
const known=new Map(d.catalog.map(g=>[g.en.toLowerCase(),g]));
d.db_catalog=links.map((l,i)=>{const p=pages.get(bySlug(l.name)),old=known.get(l.name.toLowerCase()),fieldLines=(p?.lines||[]).filter(l=>/^Level:|^Tier:|^Cost:|^Cooldown Time:|^Attack Speed:|^Attack Damage:|^Reservation:|^Cost Multiplier:|^Support Requirements:/.test(l.text)).slice(0,8).map(l=>clean(l.text));return {id:'DB'+String(i+1).padStart(3,'0'),en:l.name,ko:old?.ko||l.name,translation:old?.translation||'한글 미확인',kind:l.line<=64?'제작 재료':l.line<126?'스킬·부여 능력':'보조 젬',status:access(p),description:old?.description||'공개 허브의 개별 항목을 확인했다. 본문이 비어 있거나 기존 데이터와 충돌하면 효과를 확정하지 않는다.',fields:fieldLines,legacy_warning:!!p?.lines.some(x=>x.text.includes('[DNT-UNUSED]')),catalog_id:old?.id||'',information_date:'2026-12-03',checked_at:checked,sources:[source(bySlug(l.name)),hub]};});
// Newly readable item-granted skills get dedicated mechanism records.
for(const [name,note] of Object.entries(notes.skills)){
 const p=pages.get(bySlug(name));let g=d.catalog.find(g=>g.en===name);if(!g){g={id:'G'+String(d.catalog.length+1).padStart(3,'0'),en:name,ko:note[0],translation:'임시',kind:'스킬',family:'고유 아이템 부여',acquisition:'고유 아이템 부여',change:'1.0 공개 · 아이템 스킬',status:'DB 시연 전사',description:note[1],preview_values:note[2],limits:'표시된 젬 레벨 요구 사항과 장비 요구 레벨을 혼동하지 않는다. 최종 출시·실측값 미확인.',information_date:'2026-12-03',date_basis:'DB 공개 전사 확인일 스냅샷',checked_at:checked,sources:[source(bySlug(name))],provenance:[]};d.catalog.push(g);}
}
for(const g of d.catalog){const row=d.db_catalog.find(r=>r.en===g.en);if(row){g.database_check={status:row.status,checked_at:checked,sources:row.sources};if(!g.sources.includes(row.sources[0]))g.sources.push(row.sources[0]);}}
const modules=[
 ['Assassin','어쌔신','전직','미사용 노드·MTX 데이터가 섞여 있어 원시 노드를 최종 어쌔신 전직 효과로 채택하지 않는다.'],
 ['Infiltrator','인필트레이터','전직','이전 Longliner·Phantom 미사용 노드와 공식 영상 링크가 함께 존재한다.'],
 ['Knight','기사','전직','커뮤니티 설명에는 깃발 선택·종자·Glory·Valour가 있지만 상단 Giller 미사용 노드와 분리해야 한다.'],
 ['Master-at-Arms','무기의 달인','전직','개별 DB 페이지 접근 실패. 다른 경로의 정보와 최종 노드 표는 추가 검수 대상.'],
 ['Infernalist','인퍼널리스트','기존 전직','기존 노드 목록을 읽었으나 완전한 1.0 전후 비교표는 없다.'],
 ['Blood_Mage','블러드 메이지','기존 전직','기존 치명타·출혈 노드와 1.0 개편 발표를 같은 데이터 버전으로 합치지 않는다.'],
 ['Acolyte_of_Chayula','차율라의 수행자','기존 전직','옛 Darkness 관련 노드와 신규 그림자 자원의 동명 개념을 구분해야 한다.'],
 ['One_Hand_Swords','한손검','기반 아이템','표시 기반 16종에 Energy Blade 같은 항목이 포함된다. DB 존재만으로 1.0 획득 가능 판정 금지.'],
 ['Two_Hand_Swords','양손검','기반 아이템','기반 수치와 고유 공개 예시의 최종 수치를 분리한다.'],
 ['Daggers','단검','기반 아이템','기반 목록과 스킬별 단검 요구 사항·패링 방패 조건을 따로 확인한다.'],
 ['Traps','덫','기반 아이템','덫 장비, 설치형 스킬, 발동 키워드는 서로 다른 엔티티다.'],
 ['Act_5','5장','캠페인','지역 목록 0, 퀘스트 7로 표시된다. 목록 미완성을 콘텐츠 없음으로 읽지 않는다.'],
 ['Act_6','6장','캠페인','지역 22로 표시되지만 Azmeri 관련 옛 데이터가 포함되어 공개 1.0 지역 전체로 확정할 수 없다.'],
 ['Glory','영광','자원','스킬별 별도 획득·소비 자원. 발동 중 획득 제한과 깃발 예외가 있다.'],
 ['Valour','용맹','자원','DB 설명은 옛 깃발 용맹 규칙을 보여 주지만 새 깃발은 Glory를 쓰는 문구도 있다. 동의어로 치환하지 않는다.'],
 ['Guard','가드','방어','적중 피해 완충 버프. 지속 피해 방어로 확대하지 않는다.'],
 ['Darkness','어둠','자원','수행자 노드와 그림자 스킬의 어둠이 한 페이지에 모인다. 엔티티·버전 확인 필요.'],
 ['Stealth','은신','상태','미사용 패시브 원시 데이터와 새 은신 설명을 구분해야 한다.'],
 ['Blood_Loss','혈액 손실','자원','대상이 받은 물리 지속 피해의 누적량으로 설명된다. 출혈 자체 또는 출혈 중첩 수와 동의어가 아니다.']
];
d.db_modules=modules.map(([slug,ko,kind,detail],i)=>({id:'M'+String(i+1).padStart(2,'0'),en:slug.replaceAll('_',' '),ko,kind,status:access(pages.get('https://poe2db.tw/us/'+slug)),detail,information_date:'2026-12-03',checked_at:checked,sources:[source('https://poe2db.tw/us/'+slug)]}));
d.db_modules.push({id:'M20',en:'Passive Skill Tree (node only)',ko:'패시브 트리 · 노드 전용',kind:'패시브',status:'연결·효과 전체 미확인',detail:'1.0 전용 플래너는 확인했지만 반환 텍스트는 조작 UI뿐이다. 전체 노드 효과·연결·최단 경로가 게임과 일치한다고 검증하지 않았다.',information_date:'2026-12-03',checked_at:checked,sources:[source('https://poe2db.tw/passive-1.0/','PoE2DB 1.0 패시브 노드 플래너')]});
const shroud=d.catalog.find(g=>g.en==='Shroud');if(shroud){shroud.description='신규 DB 본문은 단검 돌진으로 은신하고 출발 지점에 음영을 남기는 스킬이다. 다른 스킬 사용 중 끊고 사용할 수 있으며, 은신하지 않은 상태의 처치가 재사용 대기시간을 초기화한다.';shroud.preview_values='DB Lv20 예시: 마나 81, 재사용 7초, 공격 피해 94%, 음영 생명력은 자신의 최대 생명력 97%. 고유 몬스터 실명 반경 8m.';shroud.limits='기존 vaal.tools의 [DNT-UNUSED] 25 Spirit 자료는 이 신규 본문과 별개다. 이전 기사 Lv1의 마나 12·재사용 8초와 레벨이 달라 직접 너프·버프 비교하지 않는다.';shroud.status='DB 시연 전사';shroud.information_date='2026-12-03';shroud.date_basis='PoE2DB 신규 본문 열람 스냅샷 · 원문 게시일 미확인';shroud.checked_at=checked;}
const viper=d.catalog.find(g=>g.en==='Viper Strike');if(viper){viper.description='단검으로 찌르며 중독을 유발한다. 먼 대상에게 돌진하면 Virulent Burst도 발동하고 기습은 다음 근접 공격 3회에 이 폭발을 부여한다.';viper.limits=viper.limits.split(' PoE2DB에서 발동 명칭은')[0]+' PoE2DB에서 발동 명칭은 Virulent Burst로 표시된다. 이전 Virulent Strike 표기는 별칭 메모로만 보존.';}
const thunder=uniques.find(u=>u.en==='Thunderstep');if(thunder){thunder.category='Boots';thunder.base='Steeltoe Boots (이전 DB)';thunder.effects_en=pages.get(bySlug('Thunderstep')).lines.filter(l=>/^##### (?:\(|\+)/.test(l.text)).map(l=>clean(l.text.slice(6)));}
const sacred=uniques.find(u=>u.en==='Sacred Flame');if(sacred){sacred.status='영·한 문구 불일치';sacred.description='주변 아군 생명력 재생의 기준이 영문과 한국어 목록에서 다르게 읽힌다. 영문은 아군 자신의 최대 생명력(their Maximum Life), 한국어는 플레이어의 최대 생명력이라고 표시한다.';sacred.limits='실제 계산 기준을 게임에서 검증하지 못했다. 번역문만으로 플레이어 생명력 비례 재생이라고 확정하지 않는다. 괄호 수치 범위는 일치하더라도 의미는 다를 수 있다.';sacred.english_excerpt='Allies in your Presence Regenerate (2—3)% of their Maximum Life per second';}
for(const r of d.db_catalog){const p=pages.get(bySlug(r.en));if(p&&r.kind!=='제작 재료'&&!p.lines.some(l=>l.text==='Attack'||l.text==='Spell'||l.text==='Support'||l.text==='Buff'||l.text==='Banner'||l.text==='Warcry'||l.text==='Minion')){if(p.lines.some(l=>/PassiveSkillsHash|IsBuffDefinition|BuffGroupsID/.test(l.text)))r.status='동명 원시 데이터 혼재';}if(r.en==='Open Wound II')r.description='적중 공격을 보조해 출혈 지속시간을 늘리고, 해당 출혈이 유지되는 동안 대상이 모든 출처에서 받는 물리 피해를 증가시킨다. DB 문구는 지속시간 +15%, 받는 물리 피해 +15%, 비용 배율 120%다.';if(r.en==='Malignant Growth')r.description='식물 스킬이 Overgrow 상태가 될 때 지연 폭발 꽃을 발동한다. 복사된 부모 Lv19 예시는 무기와 무관한 기본 물리 194~292, 반경 2.5m, 지연 3초다. 내부 Category는 Accelerated Growth로 달라 최종 이름·계열 매핑은 미확인.';}
const addTerm=(id,en,ko,definition,note,sources,translation='작업 표준')=>{if(!d.glossary.some(t=>t.id===id))d.glossary.push({id,en,ko,definition,note,sources,translation});};
for(const [en,[ko,description]] of Object.entries(require('./db-terms.json'))){const r=d.db_catalog.find(r=>r.en===en);if(r){r.ko=ko;r.translation='임시';r.description=description;if(r.kind==='제작 재료')r.sources.push(currencyIndex);addTerm('db-'+r.id.toLowerCase(),en,ko,description,'공식 한국어 표기를 확인하지 못한 작업용 번역.',r.sources,'임시');}}
for(const u of uniques)addTerm('unique-'+u.id.toLowerCase(),u.en,u.ko,'고유 아이템 · '+u.base,u.limits,u.sources,u.translation==='임시'?'임시':'작업 표준');
for(const [name,n] of Object.entries(notes.skills))addTerm('item-skill-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,n[0],n[1],n[2],[source(bySlug(name))],'임시');
addTerm('cultivated-unique','Cultivated Unique','재배 고유 변형','기본 고유 아이템과 구분해 저장하는 재배 변형 효과.','48개 변형을 48개 신규 고유 아이템으로 합산하지 않는다.',[indexEn,indexKr]);
addTerm('showcase-roll','Showcase roll','공개 예시 수치','시연에서 공개된 한 개 아이템의 값.','단일 예시·옵션 범위·내부 데이터·최종 실측을 구분한다.',[newIndex]);
const audits=[
 ['PoE2DB 목록과 개별 페이지의 버전 충돌','Blueflame 일반 목록은 Frostflame·냉기 점화 기여, 개별 옵션 표는 0.5.5 지능·고정 ES 문구. 같은 사이트의 서로 다른 레이어다.','목록 전사와 개별 구버전 DB를 분리. 새 옵션에 옛 옵션을 합산하지 않는다.',[indexEn,source(bySlug('Blueflame Bracers'))]],
 ['고유 개수 분모와 재배 중복','일반 목록 447개 항목과 별도 재배 48개를 전수 수집했다. 신규 17·변경 13 목록은 일반 목록과 겹친다.','이름으로 중복 제거한 합집합을 사용. 거래소 463개라는 다른 집계와 수치가 같아도 같은 모집단으로 보지 않는다.',[indexEn,newIndex,hub]],
 ['공개 수치의 범위 오인','일부 목록에는 134%, 1.7, +5.01%처럼 한 개 시연 아이템 값이 표시된다.','괄호 범위가 있는 줄과 단일 예시를 분리하고 예시를 최저·최고 범위로 추론하지 않는다.',[indexEn,newIndex]],
 ['댓글의 Frostflame 혼동','12/2~3 Reddit 색인 댓글에서 보조 젬인지 새 팔보호구 부여 능력인지 혼동했다. 직접 댓글 페이지는 접근 실패. DB Frostflame은 Spell·Persistent로 표시된다.','고유 아이템 부여 주문으로 분류. 댓글의 빠른 동결 설명은 단서이며 별도 플레이 재현의 증거가 아니다.',[source('https://www.reddit.com/r/pathofexile2builds/comments/1yb8ai9/i_really_hope_this_build_survives_10_its_simply/','Reddit Pyro Ward 댓글','Reddit-user-comments'),source(bySlug('Frostflame'))]],
 ['Xoph 문구 누락','공개 목록이 20% of Non Damage라는 불완전한 텍스트를 반환한다.','Non-Fire 등의 생략된 피해 종류를 임의 복원하지 않고 보류.',[indexEn,source(bySlug("Xoph's Blood"))]],
 ['노드·몬스터 동명이인','Assassin·Infiltrator·Knight에는 DNT-UNUSED 노드, Riptide에는 망령, Spirit Of The Boar에는 몬스터가 섞여 있다.','아이템·부여 스킬·버프·몬스터·패시브를 분리. 원시 DB 존재로 1.0 사용 가능 판정 금지.',[source(bySlug('Assassin')),source(bySlug('Riptide')),source('https://poe2db.tw/us/Spirit_Of_The_Boar')]]
];
for(const [topic,observation,decision,sources] of audits){let a=d.audits.find(a=>a.topic===topic);if(!a){a={topic};d.audits.push(a);}Object.assign(a,{observation,decision,sources,checked_at:checked});}
d.db_audit={checked_at:checked,scope:'PoE2DB 일반 고유 목록 전체, 재배 목록 전체, 1.0 허브에 열거된 신규·변경 고유/젬/제작 재료, 관련 전직·기반·캠페인·자원 페이지',index_lines:{us:8090,kr:8213},counts:{general_rows:447,cultivated_rows:cultivated.length,new_list:17,changed_list:13,unique_union:uniques.length,hub_entries:d.db_catalog.length},limits:['전수 수집은 공개 목록을 빠짐없이 인덱싱했다는 뜻이다. 미공개 신규 40여 종·개편 70여 종 전체의 최종 효과를 확보했다는 뜻이 아니다.','개별 URL의 접근성·표시 버전을 점검했지만, 반환 일부만 있는 페이지의 모든 하위 효과까지 독립 검증한 것은 아니다.','일반 목록·개별 페이지·고유 공개 목록에 서로 다른 데이터가 공존한다. 실제 DB 갱신 날짜와 게임 클라이언트 버전 해시를 확인하지 못했다.','원본 이미지 링크는 추적했지만 픽셀 직접 판독은 미완료. 동일 원본을 재게시한 DB·블로그는 독립 실험이 아니다.','거래 가격·드롭 확률·최종 패시브 전체·최종 전직 전체·몬스터 전체 스탯·제작 옵션 전체는 1.0 전수 확정 범위가 아니다.']};
const summary=`PoE2DB 전수 점검: 일반 고유 447개 + 재배 ${cultivated.length}개; 1.0 신규17·변경13과 중복 제거한 고유 합집합 ${uniques.length}개. 1.0 허브 ${d.db_catalog.length}개 항목과 관련 시스템 20개를 점검하고 목록/개별 페이지의 버전 충돌·미확보 범위를 기록.`;
if(!d.audits.some(a=>a.topic==='Sacred Flame 영·한 재생 기준 차이'))d.audits.push({topic:'Sacred Flame 영·한 재생 기준 차이',observation:'영문은 아군 자신의 최대 생명력, 한국어 목록은 플레이어의 최대 생명력 기준으로 읽히는 문구다. 447개 항목의 괄호 수치 범위 대조는 모두 일치했지만 의미 검증을 대신하지 못한다.',decision:'영문 원문 한 줄과 한국어 전사를 함께 보존하고 실제 계산 기준은 보류.',sources:sacred.sources,checked_at:checked});
const newClaims=[
 ['C39','DB 버전','PoE2DB는 1.0 공개 전사와 이전 DB가 혼재','일반 고유 목록에는 새 효과가 반영됐지만 Blueflame Bracers 등 개별 능력치 표에는 Version 0.5.5와 기존 옵션이 남아 있다. 사이트 전체의 최종 1.0 교체로 확정할 수 없다.',[indexEn,source(bySlug('Blueflame Bracers'))]],
 ['C40','DB 전수 조사','고유 463종 합집합과 재배 48개를 분리','일반 목록 447개, 신규 공개 17개, 변경 예고 13개를 이름으로 중복 제거하면 고유 463종이다. 재배 48개는 별도 변형이다. 이 집합이 출시 최종 드롭 아이템 전부라는 뜻은 아니다.',[indexEn,indexKr,newIndex,hub]],
 ['C41','신규 메커니즘','Frostflame은 고유 아이템 부여 주문','푸른불길 팔보호구의 새 부여 주문은 점화한 적에게 얼음을 붙여 동결을 축적하고 해당 점화가 끝날 때까지 추가 점화를 막는다. 댓글의 보조 젬 혼동과 구분했다.',[source(bySlug('Frostflame')),source(bySlug('Blueflame Bracers'))]]
];
for(const [id,category,title,detail,sources] of newClaims){const c={id,category,title,detail,sources,status:'DB 전사',check:'동적 DB 및 공개 전사를 확인. 최종 게임 적용·원본 이미지 픽셀·실측 재현과 구분.',information_date:'2026-12-03',date_basis:'2026-12-03 열람 스냅샷 · 게시/패치일 아님',checked_at:checked,creators:[]};const i=d.claims.findIndex(x=>x.id===id);if(i<0)d.claims.push(c);else d.claims[i]=c;}
if(!d.changelog.some(c=>c.summary===summary))d.changelog.push({date:checked,summary});
d.scope='PoE2 1.0 공개 정보·고유 전수 목록·젬·메커니즘 / 동적 DB 버전 혼재 검수';d.checked_at=checked;
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');fs.writeFileSync(path.join(cap,'page-map.json'),JSON.stringify([...pages.values()],null,2));console.log(JSON.stringify({...d.db_audit.counts,sources:d.sources.length,terms:d.glossary.length,catalog:d.catalog.length,pages:pages.size}));
