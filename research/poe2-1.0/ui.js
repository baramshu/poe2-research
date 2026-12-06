/* Offline report controls: tabs, filters, pagination and deep links. */
(()=>{'use strict';
const byId=id=>document.getElementById(id);
const specs=JSON.parse(byId('report-config').textContent),states={};
const tabs=Array.from(document.querySelectorAll('[role="tab"]'));
const panels=Array.from(document.querySelectorAll('[role="tabpanel"]'));
const passiveSets=JSON.parse(byId('passive-config').textContent);
function showPassives(id,clear=false){
 if(!passiveSets.length)return;
 const select=byId('passive-select'),search=byId('passive-search');
 if(id)select.value=id;if(clear)search.value='';
 const words=search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);let count=0,total=0;
 for(const set of passiveSets){const active=set.id===select.value;byId('viewer-'+set.id).hidden=!active;
  for(const node of set.nodes){const match=words.every(w=>node.search.includes(w));byId(node.id).hidden=!match;if(active){total++;if(match)count++;}}
 }
 byId('passive-count').textContent=count+' / '+total+'개 노드';byId('passive-empty').hidden=total===0||count>0;
}
if(passiveSets.length){byId('passive-select').addEventListener('input',()=>showPassives());byId('passive-search').addEventListener('input',()=>showPassives());showPassives('ASC02');}
function activate(id,scroll=false){
 if(!byId(id))return;
 for(const panel of panels)panel.hidden=panel.id!==id;
 for(const tab of tabs){const active=tab.getAttribute('aria-controls')===id;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;}
 if(scroll)byId(id).scrollIntoView({block:'start'});
}
function controls(prefix){return Array.from(document.querySelectorAll('[id^="'+prefix+'-"]')).filter(el=>el.matches('input,select')&&el.id!==prefix+'-size');}
function run(prefix,resetPage=true){
 const spec=specs[prefix],state=states[prefix];if(resetPage)state.page=0;
 const words=byId(prefix+'-q').value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
 const matches=state.rows.filter(row=>{
  let ok=words.every(word=>(row.dataset.search||'').includes(word));
  for(const [control,field] of Object.entries(spec.extras||{})){const value=byId(prefix+'-'+control).value;if(value)ok=ok&&(control==='creator'?(row.dataset[field]||'').split('|').includes(value):row.dataset[field]===value);}
  if(spec.dates){const from=byId(prefix+'-from').value,to=byId(prefix+'-to').value;ok=ok&&(!from||row.dataset.date>=from)&&(!to||row.dataset.date<=to);}
  row.dataset.match=String(ok);return ok;
 });
 const size=Number(byId(prefix+'-size').value)||10,pages=Math.max(1,Math.ceil(matches.length/size));
 state.page=Math.max(0,Math.min(state.page,pages-1));state.matches=matches;
 const visible=new Set(matches.slice(state.page*size,(state.page+1)*size));
 for(const row of state.rows)row.hidden=!visible.has(row);
 byId(prefix+'-count').textContent=matches.length+' / '+state.rows.length+'건';
 if(spec.advanced){const more=byId(prefix+'-more');const active=controls(prefix).filter(input=>more.contains(input)&&input.value).length;byId(prefix+'-more-label').textContent='추가 필터'+(active?' · '+active+'개 적용':'');}
 byId(prefix+'-page').textContent=(state.page+1)+' / '+pages+' 페이지';
 byId(prefix+'-prev').disabled=state.page===0;byId(prefix+'-next').disabled=state.page>=pages-1;
 window.reportPageButtons(prefix,state.page,pages,p=>{state.page=p;run(prefix,false);});
 byId(prefix+'-empty').style.display=matches.length?'none':'block';
}
function reveal(id,scroll=true){
 const target=byId(id);if(!target)return false;
 const passiveSet=passiveSets.find(s=>'viewer-'+s.id===id||s.nodes.some(n=>n.id===id));
 if(passiveSet){showPassives(passiveSet.id,true);activate('pane-classes');if(target.tagName==='DETAILS')target.open=true;}
 for(const [prefix,state] of Object.entries(states)){
  const row=state.rows.find(row=>row===target||row.contains(target));if(!row)continue;
  if(row.dataset.match!=='true'){for(const input of controls(prefix))input.value='';run(prefix);}
  const size=Number(byId(prefix+'-size').value)||10;state.page=Math.floor(state.matches.indexOf(row)/size);run(prefix,false);break;
 }
 const panel=target.closest('[role="tabpanel"]');if(panel)activate(panel.id);
 let parent=target.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}
 if(scroll)target.scrollIntoView({block:'start'});return true;
}
for(const prefix of Object.keys(specs)){
 states[prefix]={rows:Array.from(byId(prefix+'-rows').children),page:0,matches:[]};
 for(const input of controls(prefix))input.addEventListener('input',()=>run(prefix));
 byId(prefix+'-size').addEventListener('input',()=>run(prefix));
 for(const [suffix,delta] of [['prev',-1],['next',1]])byId(prefix+'-'+suffix).addEventListener('click',()=>{states[prefix].page+=delta;run(prefix,false);});
 document.querySelector('[data-reset="'+prefix+'"]').addEventListener('click',()=>{for(const input of controls(prefix))input.value='';run(prefix);});run(prefix);
}
for(const [index,tab] of tabs.entries()){
 const select=()=>{activate(tab.getAttribute('aria-controls'),true);history.replaceState(null,'','#'+tab.getAttribute('aria-controls'));};
 tab.addEventListener('click',select);tab.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();tabs[next].focus();tabs[next].click();});
}
for(const link of document.querySelectorAll('a[href^="#"]'))link.addEventListener('click',event=>{const id=decodeURIComponent(link.getAttribute('href').slice(1));if(reveal(id)){event.preventDefault();history.pushState(null,'','#'+id);}});
if(panels.length)activate(panels[0].id);
window.reportNavigate=id=>{if(reveal(id)){history.pushState(null,'','#'+id);return true;}return false;};
function followHash(){const hash=location.hash.slice(1);if(hash)reveal(decodeURIComponent(hash));}
window.addEventListener('hashchange',followHash);followHash();
byId('print').addEventListener('click',()=>window.print());
})();
