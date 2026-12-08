const fs=require('fs'),path=require('path'),vm=require('vm'),a=require('assert/strict');
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8'),config=html.match(/id="asc-tree-config">([\s\S]*?)<\/script>/)[1],cfg=JSON.parse(config);
class Element{
 constructor(tag='div'){this.tagName=tag;this.value='';this.attrs={};this.listeners={};this.dataset={};this.children=[];this.classList={toggle(){}};}
 addEventListener(n,fn){this.listeners[n]=fn;}setAttribute(n,v){this.attrs[n]=v;}
 set innerHTML(s){this.html=s;this.children=[...s.matchAll(/<(button|g)\b[^>]*data-(tree-pick|asc-sheet|keyword)="([^"]+)"[^>]*>/g)].map(m=>{const e=new Element(m[1]);e.dataset[{ 'tree-pick':'treePick','asc-sheet':'ascSheet',keyword:'keyword'}[m[2]]]=m[3];return e;});}
 get innerHTML(){return this.html||'';}querySelectorAll(s){if(s==='img')return [];return this.children.filter(e=>s.includes('tree-pick')?e.dataset.treePick:s.includes('asc-sheet')?e.dataset.ascSheet!==undefined:s.includes('keyword')?e.dataset.keyword:true);}
 toggleAttribute(n,on){if(on)this.attrs[n]='';else delete this.attrs[n];}getBoundingClientRect(){return {width:800,height:600,top:100};}setPointerCapture(){}scrollIntoView(){}
}
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new Element());return els.get(id);};get('asc-tree-config').textContent=config;get('asc-tree-mode').value='preview';
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'ascendancy-tree.js'),'utf8'),{document:{getElementById:get},window:{innerHeight:800}},{timeout:3000});
const change=(id,v,event='change')=>{get(id).value=v;get(id).listeners[event]();},pick=id=>get('asc-tree-node-list').children.find(e=>e.dataset.treePick===id).listeners.click();
a.equal(get('asc-tree-class').value,'ASC13');a.equal(get('asc-tree-count').textContent,'24 / 24개 노드');a.equal(get('asc-tree-svg').attrs.hidden,undefined);a(get('asc-tree-svg').innerHTML.includes('PathfinderAscendancy.webp'));
pick('PT61991');a(get('asc-tree-inspector').innerHTML.includes('40% 감폭'));a(get('asc-tree-inspector').innerHTML.includes('달리는 동안'));a(get('asc-tree-inspector').innerHTML.includes('강력 기절'));
const heavy=cfg.terms.find(t=>t.ko==='강력 기절');get('asc-tree-inspector').children.find(e=>e.dataset.keyword===heavy.id).listeners.click();a(get('asc-keyword-detail').innerHTML.includes('기절 게이지'));
pick('PT29074');a(get('asc-tree-inspector').innerHTML.includes('50% 감폭'));const poison=cfg.terms.find(t=>t.ko==='중독');get('asc-tree-inspector').children.find(e=>e.dataset.keyword===poison.id).listeners.click();a(get('asc-keyword-detail').innerHTML.includes('4초'));a(get('asc-keyword-detail').innerHTML.includes('변경 전 설명'));
pick('PT38004');a(get('asc-tree-inspector').innerHTML.includes('(100—408)%'));a(!get('asc-tree-inspector').innerHTML.includes('(70—185)%'));
change('asc-tree-mode','official');a.equal(get('asc-tree-count').textContent,'24 / 24개 노드');pick('PT61991');a(get('asc-tree-inspector').innerHTML.includes('30% 감폭'));a(!get('asc-tree-inspector').innerHTML.includes('40% 감폭'));
const initial=get('asc-tree-svg').attrs.viewBox;get('asc-tree-plus').listeners.click();a.notEqual(get('asc-tree-svg').attrs.viewBox,initial);get('asc-tree-fit').listeners.click();a.equal(get('asc-tree-svg').attrs.viewBox,initial);
const graphNode=get('asc-tree-svg').children[0];let prevented=false;graphNode.listeners.keydown({key:'Enter',preventDefault(){prevented=true;}});a(prevented);
get('asc-tree-svg').listeners.pointerdown({target:{closest(){return null;}},clientX:0,clientY:0,pointerId:1});get('asc-tree-svg').listeners.pointermove({clientX:80,clientY:60});a.notEqual(get('asc-tree-svg').attrs.viewBox,initial);get('asc-tree-svg').listeners.pointercancel();
change('asc-tree-q','no-such-node','input');a(get('asc-tree-inspector').innerHTML.includes('검색과 일치하는 노드가 없습니다'));change('asc-tree-q','','input');change('asc-tree-mode','preview');
a.equal((get('asc-tree-class').innerHTML.match(/<option /g)||[]).length,27);change('asc-tree-class','ASC01');a.equal(get('asc-tree-count').textContent,'9 / 9개 노드');pick('ASC01-N07');a(get('asc-tree-preview').innerHTML.includes('Assassin_Tree_Part2.png'));a(get('asc-tree-inspector').innerHTML.includes('피의 추적자'));
change('asc-tree-class','ASC05');a.equal(get('asc-tree-count').textContent,'23 / 23개 노드');for(const removed of cfg.classes.find(c=>c.id==='ASC05').removed)a(!get('asc-tree-node-list').children.some(e=>e.dataset.treePick===removed.id));a(get('asc-tree-release-summary').innerHTML.includes('삭제된 노드 (3)'));
change('asc-tree-class','ASC25');a.equal(get('asc-tree-count').textContent,'20 / 20개 노드');a(get('asc-tree-inspector').innerHTML.includes('기본'));change('asc-tree-class','ASC03');a(get('asc-tree-inspector').innerHTML.includes('공식 소개'));
a.equal(cfg.nodes.length,431);a.equal(cfg.classes.flatMap(a=>a.preview).length,465);a.equal(cfg.terms.length,206);
console.log('Ascendancy UI: complete default Pathfinder24, current40%/original30%, click keyword/current Poison4s, updated granted skills, 27 classes465 nodes, archived431, keyboard/zoom/drag and new images OK');
