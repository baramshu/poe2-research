(()=>{'use strict';const el=id=>document.getElementById(id);if(!el('patch-q'))return;
 const cards=[...document.querySelectorAll('.patch-card')];
 function run(){const words=el('patch-q').value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean),kind=el('patch-kind').value,evidence=el('patch-evidence').value;let n=0;for(const c of cards){c.hidden=!!(evidence&&evidence!==c.dataset.patchEvidence)||!!(kind&&kind!==c.dataset.patchCategory)||!words.every(w=>c.dataset.patchSearch.includes(w));if(!c.hidden)n++;}el('patch-count').textContent=n+' / '+cards.length+'개 주제';el('patch-empty').hidden=n>0;}
 function reset(){el('patch-q').value='';el('patch-kind').value='';el('patch-evidence').value='';run();}
 for(const id of ['patch-q','patch-kind','patch-evidence'])el(id).addEventListener('input',run);el('patch-reset').addEventListener('click',reset);
 function reveal(id){if(cards.some(c=>c.id===id)){reset();el(id).scrollIntoView({block:'start'});}}
 // Static report links replace history without firing hashchange; dynamic search links use the native hash event.
 document.addEventListener('click',event=>{const a=event.target.closest('a[href^="#"]');if(a)reveal(a.getAttribute('href').slice(1));});
 window.addEventListener('hashchange',()=>reveal(location.hash.slice(1)));run();
})();
