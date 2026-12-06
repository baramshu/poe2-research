const {spawnSync}=require('node:child_process'),path=require('node:path');
const tasks={build:['research/poe2-1.0/render.cjs'],test:['scripts/check.cjs'],package:['research/poe2-1.0/package-site.cjs'],preview:['scripts/preview.cjs'],'stage-release':['scripts/stage-release.cjs']};
tasks.check=[...tasks.build,...tasks.test,...tasks.package];
const task=process.argv[2]||'check';
if(!tasks[task]){console.error('Usage: node scripts/run.cjs '+Object.keys(tasks).join('|'));process.exit(1);}
for(const script of tasks[task]){
 const r=spawnSync(process.execPath,[path.resolve(__dirname,'..',script)],{stdio:'inherit',cwd:path.resolve(__dirname,'..')});
 if(r.error||r.status!==0){if(r.error)console.error(r.error.message);process.exit(r.status||1);}
}
