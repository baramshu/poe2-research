// Execute viewer controls against a minimal DOM; pixel layout needs browser review.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');
const config=html.match(/id="asc-tree-config">([\s\S]*?)<\/script>/)[1];
class Element {
 constructor(){this.value='';this.attrs={};this.listeners={};this.children=[];this.dataset={};this.classList={toggle(){}};}
 addEventListener(name,fn){this.listeners[name]=fn;}
 setAttribute(name,value){this.attrs[name]=value;}
 set innerHTML(value){this.html=value;this.children=[...value.matchAll(/<(?:button|g)\b[^>]*data-tree-pick="([^"]+)"[^>]*>/g)].map(m=>{const e=new Element();e.dataset.treePick=m[1];e.attrs['aria-pressed']=m[0].match(/aria-pressed="([^"]+)"/)?.[1];return e;});}
 get innerHTML(){return this.html||'';}
 querySelectorAll(selector){if(selector==='img'||selector==='.asc-tree-art'||selector==='.asc-inspector-effects')return [];return this.children;}
 getBoundingClientRect(){return {width:800,height:600};}
 toggleAttribute(name,force){if(force)this.attrs[name]='';else delete this.attrs[name];}
 setPointerCapture(){}
}
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
get('asc-tree-config').textContent=config;get('asc-tree-mode').value='preview';
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'ascendancy-tree.js'),'utf8'),{document:{getElementById:get}},{timeout:2000});
const change=(id,value,event='change')=>{get(id).value=value;get(id).listeners[event]();};
assert.equal(get('asc-tree-count').textContent,'7 / 7개 노드');
assert.equal(get('asc-tree-svg').attrs.hidden,'');
assert.equal(get('asc-tree-preview').children.length,5);
assert(get('asc-tree-preview').innerHTML.includes('infiltrator/tree.webp'));
get('asc-tree-preview').children[0].listeners.click();
assert(get('asc-tree-inspector').innerHTML.includes('완전범죄'));
assert(get('asc-tree-inspector').innerHTML.includes('Grants Scapegoat'));
assert(get('asc-tree-inspector').innerHTML.indexOf('희생양')<get('asc-tree-inspector').innerHTML.indexOf('Grants Scapegoat'));
change('asc-tree-class','ASC04');assert.equal(get('asc-tree-count').textContent,'14 / 14개 노드');
assert.equal(get('asc-tree-preview').children.length,14);
const pick=get('asc-tree-node-list').children.at(-1);pick.listeners.click();
assert(get('asc-tree-inspector').innerHTML.includes('1.0 사전 공개'));
assert.equal(pick.attrs['aria-pressed'],'true');
change('asc-tree-q','no-such-passive','input');
assert.equal(get('asc-tree-count').textContent,'0 / 14개 노드');
assert(get('asc-tree-inspector').innerHTML.includes('일치하는 노드가 없습니다'));
change('asc-tree-q','','input');change('asc-tree-mode','official');
assert.equal(get('asc-tree-svg').attrs.hidden,undefined);
assert(get('asc-tree-svg').innerHTML.includes('<line '));
assert(get('asc-tree-inspector').innerHTML.includes('GGG 공식 0.5.5'));
const node=get('asc-tree-svg').children.at(-1);let prevented=false;
node.listeners.keydown({key:'Enter',preventDefault(){prevented=true;}});
assert(prevented);assert.equal(node.attrs['aria-pressed'],'true');
get('asc-tree-plus').listeners.click();assert.equal(get('asc-tree-svg').attrs.viewBox,'80 60 640 480');
get('asc-tree-fit').listeners.click();assert.equal(get('asc-tree-svg').attrs.viewBox,'0 0 800 600');
get('asc-tree-svg').listeners.pointerdown({target:{closest(){return null;}},clientX:0,clientY:0,pointerId:1});
get('asc-tree-svg').listeners.pointermove({clientX:80,clientY:60});
assert.equal(get('asc-tree-svg').attrs.viewBox,'-80 -60 800 600');
get('asc-tree-svg').listeners.pointercancel();
console.log(JSON.stringify({preview_selection:'passed',empty_search:'passed',official_graph:'passed',keyboard_selection:'passed',zoom_fit_drag:'passed',visual_review:'pending'}));
const cfg=JSON.parse(config);
assert(cfg.nodes.every(n=>/[가-힣]/.test(n.ko)));
assert(cfg.nodes.every(n=>!n.stats.length||n.stats_ko?.length));
assert(cfg.classes.filter(a=>a.preview.length).every(a=>a.preview.every(n=>n.effect_en)));
assert(cfg.classes.find(a=>a.en==='Pathfinder').art.includes('PathfinderAscendancy.webp'));
const preview=cfg.classes.flatMap(a=>a.preview),positioned=preview.filter(n=>n.preview_position);
assert.equal(positioned.length,19);assert.equal(preview.filter(n=>!n.preview_position).length,2);
for(const n of positioned)assert(n.preview_position.every(v=>Number.isFinite(v)&&v>=0&&v<=100));
assert.equal(new Set(positioned.map(n=>n.preview_position.join(','))).size,19);
console.log(JSON.stringify({korean_names_and_effects:'passed',english_effects_preserved:'passed',preview_hotspots:positioned.length,positions_unknown:2}));
