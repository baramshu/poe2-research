/* Curated analysis filters. Native links and details remain usable without this. */
(()=>{'use strict';
const q=document.getElementById('analysis-q'),kind=document.getElementById('analysis-kind');
const cards=Array.from(document.querySelectorAll('[data-analysis]'));
const contexts=Array.from(document.querySelectorAll('[data-context]'));
let context='all';
function run(){const words=q.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);let count=0;
 for(const card of cards){card.hidden=!(words.every(w=>card.dataset.analysis.includes(w))&&(!kind.value||card.dataset.kind===kind.value));if(!card.hidden)count++;}
 for(const el of document.querySelectorAll('.mapping-context'))el.hidden=context==='boss';
 for(const el of document.querySelectorAll('.boss-context'))el.hidden=context==='mapping';
 for(const button of contexts)button.setAttribute('aria-pressed',String(button.dataset.context===context));
 document.getElementById('analysis-count').textContent=count+' / '+cards.length+'개';document.getElementById('analysis-empty').hidden=count!==0;
}
q.addEventListener('input',run);kind.addEventListener('input',run);
for(const button of contexts)button.addEventListener('click',()=>{context=button.dataset.context;run();});
document.getElementById('analysis-reset').addEventListener('click',()=>{q.value='';kind.value='';context='all';run();});
function revealNote(id){if(!cards.some(c=>c.id===id))return;q.value='';kind.value='';context='all';run();}
for(const link of document.querySelectorAll('a[href^="#"]'))link.addEventListener('click',()=>revealNote(link.getAttribute('href').slice(1)));
window.addEventListener('hashchange',()=>revealNote(decodeURIComponent(location.hash.slice(1))));
revealNote(decodeURIComponent(location.hash.slice(1)));run();
})();
