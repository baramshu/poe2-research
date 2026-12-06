const fs=require('fs'),path=require('path'),file=path.join(__dirname,'verify.cjs');let s=fs.readFileSync(file,'utf8');
if(s.includes('builder_analysis_checks')){console.log('already extended');process.exit(0)}
function r(a,b){if(!s.includes(a))throw Error('missing verifier integration '+a.slice(0,80));s=s.replace(a,b)}
r("addEventListener(e,f){this.listeners[e]=f}","addEventListener(e,f){const previous=this.listeners[e];this.listeners[e]=previous?(...args)=>{previous(...args);f(...args);}:f;}");
r("addEventListener(k,f){this.listeners[k]=f}","addEventListener(k,f){const previous=this.listeners[k];this.listeners[k]=previous?(...args)=>{previous(...args);f(...args);}:f;}");
r('(input|select|output|button|tbody|div|p|article|tr|section|a|script|details|summary|span)', '(input|select|output|button|tbody|div|p|article|tr|section|a|script|details|summary|span|img)');
r("const m=s.match(/^\\[id\\^=", "if(s==='[data-analysis]')return allElements.filter(e=>e.attrs['data-analysis']);if(s==='[data-context]')return allElements.filter(e=>e.attrs['data-context']);if(s==='img')return allElements.filter(e=>e.tag==='img');if(s==='.mapping-context'||s==='.boss-context')return allElements.filter(e=>(e.attrs.class||'').split(' ').includes(s.slice(1)));const m=s.match(/^\\[id\\^=");
r("const visible=p=>",`// builder_analysis_checks: filter, context switching, empty state and reset.
 if(file==='report.html'){
  const cards=allElements.filter(e=>e.attrs['data-analysis']);a.equal(cards.length,8);
  const q=els.get('analysis-q'),kind=els.get('analysis-kind');
  q.value='Shockburst';q.listeners.input();a.equal(cards.filter(c=>!c.hidden).length,1);a.equal(cards.find(c=>!c.hidden).id,'BN03');
  q.value='no_such_mechanism';q.listeners.input();a.equal(cards.filter(c=>!c.hidden).length,0);a.equal(els.get('analysis-empty').hidden,false);
  els.get('analysis-reset').click();a.equal(cards.filter(c=>!c.hidden).length,8);
  kind.value='スナップ';kind.listeners.input();a.equal(cards.filter(c=>!c.hidden).length,0);
  kind.value='스냅샷';kind.listeners.input();a.equal(cards.filter(c=>!c.hidden).length,2);
  const boss=allElements.find(e=>e.attrs['data-context']==='boss');boss.click();a.equal(boss.attrs['aria-pressed'],'true');a(allElements.filter(e=>(e.attrs.class||'').includes('mapping-context')).every(e=>e.hidden));
  els.get('analysis-reset').click();a.equal(boss.attrs['aria-pressed'],'false');
  location.hash='#BN07';window.listeners.hashchange();a.equal(els.get('pane-mechanics').hidden,false);a.equal(els.get('BN07').hidden,false);
  // Restore the initial view before the legacy assertions.
  els.get('tab-summary').click();
 }
 const visible=p=>`);
fs.writeFileSync(file,s);console.log('verifier extended');
