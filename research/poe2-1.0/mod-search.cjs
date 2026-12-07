const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
function assets(d){return (d.mod_search?.datasets||[]).map(dataset=>{
 if(dataset.game!=='poe2'||!/^\d+\.\d+(?:\.\d+)?$/.test(dataset.version))throw Error('Invalid mod dataset version');
 const text=JSON.stringify(dataset),name='mod-search-v'+dataset.version+'.json';
 return {name,text,version:dataset.version,revision:dataset.revision,count:dataset.mods.length,sha256:crypto.createHash('sha256').update(text).digest('hex')};
});}
function panel(d,{esc}){
 const versions=[...new Set([d.mod_search?.target_version||'1.0',...(d.mod_search?.datasets||[]).map(x=>x.version)])];
 return `<section id="mod-search" class="mod-search"><div class="eyebrow">ITEM MODIFIERS / VERSIONED DATA</div><h2>아이템 속성 검색</h2><p class="use-hint">능력치·접두/접미·요구 레벨로 장비 속성을 찾습니다. 1.0은 패치 명시 값,0.5는 PoB/MCP 데이터를 표시합니다.</p><div class="mod-controls"><label class="grow">속성·스탯 검색<input type="search" id="mod-q" placeholder="힘 / 화염 저항 / spell damage / Strength1"></label><label>게임 버전<select id="mod-version">${versions.map(v=>`<option value="${esc(v)}">${esc(v)}${(d.mod_search?.datasets||[]).some(x=>x.version===v)?'':' · 데이터 준비 중'}</option>`).join('')}</select></label><label>속성 종류<select id="mod-kind"><option value="">접두·접미 전체</option><option value="PREFIX">접두</option><option value="SUFFIX">접미</option><option value="PATCH">패치 명시 값</option></select></label><label>요구 레벨 상한<input type="number" id="mod-level" min="1" max="100" placeholder="전체"></label><label>스탯 ID<select id="mod-stat"><option value="">전체 스탯</option></select></label><button type="button" id="mod-reset">초기화</button></div><p id="mod-status" class="mod-status" role="status" aria-live="polite"></p><div class="mod-actions"><button type="button" id="mod-legacy" hidden>0.5 자료 보기</button><button type="button" id="mod-retry" hidden>다시 불러오기</button><a id="mod-source" target="_blank" rel="noopener noreferrer" hidden>데이터 출처 ↗</a></div><div id="mod-results" class="discovery-results"></div><div class="discovery-pager"><span id="mod-numbers"></span><output id="mod-page" aria-live="polite"></output></div><details class="search-guide"><summary>버전·수치·검색 범위</summary><p>등록된 게임 버전: ${esc((d.mod_search?.datasets||[]).map(x=>x.version).join(', '))}. 새 버전 데이터는 별도로 등록하며 이전 버전으로 자동 대체하지 않습니다. PoB/MCP 수치는 해당 버전의 값으로 사용합니다.</p><p>장비 접두·접미를 대상으로 하며 속성 ID·이름·값 범위·요구 레벨을 보존합니다.1.0 PATCH ID는 사이트 식별자이며 게임 내부 ID가 아닙니다. 요구 레벨 조건을 입력하면 미기재 항목은 제외합니다. 부착 가능한 모든 장비, 등장 가중치, 티어 번호를 추정하지 않습니다. 효과 문구를 변환할 수 없는 스탯은 ID와 원본 값 범위를 표시합니다. 한국어는 검색 보조어이며 영문 속성 이름을 식별 기준으로 사용합니다.</p></details></section>`;
}
function script(d){
 const cfg={target:d.mod_search?.target_version||'1.0',datasets:assets(d).map(({text,...x})=>x)};
 const code=['mod-search-engine.js','mod-search-ui.js'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n');
 return `<script type="application/json" id="mod-search-config">${JSON.stringify(cfg).replaceAll('<','\\u003c')}</script><script data-feature="mod-search">${code}</script>`;
}
module.exports={assets,panel,script};
