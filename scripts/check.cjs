const {spawnSync}=require('node:child_process');
const path=require('node:path');
const checks=['source-scope.cjs','discovery-tests.cjs','gem-keyword-tests.cjs','explorer-extension-tests.cjs','final-search-tests.cjs','ascendancy-viewer-tests.cjs','verify.cjs','image-audit-tests.cjs','tree-grouping-tests.cjs','mod-search-tests.cjs','act-analysis-tests.cjs','patch-review-tests.cjs','official-release-tests.cjs','patch-detail-tests.cjs','entity-migration-tests.cjs','creator-review-tests.cjs','effect-presentation-tests.cjs','official-patch-tests.cjs','related-resource-tests.cjs','patch-note-reading-tests.cjs','ascendancy-release-tests.cjs','ascendancy-panel-tests.cjs','patch-reader-rich-tests.cjs'];
checks.push('official-search-tests.cjs');
for(const check of checks){
 const r=spawnSync(process.execPath,[path.join(__dirname,'../research/poe2-1.0',check)],{encoding:'utf8'});
 if(r.error||r.status!==0){console.error('FAIL '+check+'\n'+(r.error||r.stderr||r.stdout));process.exit(1);}
 console.log('PASS '+check);
}
console.log(checks.length+' checks passed. Browser visual review is separate.');
