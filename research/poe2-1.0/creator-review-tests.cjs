const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawnSync}=require('node:child_process');
const d=require('./data.json'),u=require('./updates/2026-12-07-korean-creators.json');
a.equal(new Set(d.creators.map(c=>c.name)).size,d.creators.length);
a.equal(u.creators.length,7);a.equal(u.sources.length,7);
for(const c of u.creators){a.deepEqual(d.creators.find(x=>x.name===c.name),c);a.equal(c.region,'국내');a.match(c.version,/^0\.5(?:\.5)?$/);a.match(c.limit,/미검수|미검증/);for(const id of c.sources){const s=d.sources.find(x=>x.id===id);a(s,id);a.equal(s.game,'poe2');a.match(s.version,/^0\.5/);a.equal(s.checked,u.date);}}
for(const s of u.sources){a.deepEqual(d.sources.find(x=>x.id===s.id),s);a.equal(d.sources.filter(x=>x.url===s.url).length,1);a.match(s.source_date,/^2026-\d\d-\d\d$/);a.match(s.access,/직접/);}
const wis=d.creators.find(x=>x.name==='WisMoon · Wismoon');a(wis.sources.includes('S813'));a.match(wis.finding,/가스 유탄 타이탄/);a.match(wis.limit,/업로더/);
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');for(const c of u.creators)a(html.includes(c.name),c.name);
// The dated patch must remain safe to reapply; compare bytes, including generated fields.
const file=path.join(__dirname,'data.json'),before=fs.readFileSync(file),hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const r=spawnSync(process.execPath,[path.join(__dirname,'apply-update.cjs'),'updates/2026-12-07-korean-creators.json'],{encoding:'utf8'});a.equal(r.status,0,r.stderr);a.equal(hash(fs.readFileSync(file)),hash(before),'idempotent creator update');
console.log(JSON.stringify({creators:d.creators.length,added:7,sources:7,original_creators_preserved:true,idempotent:true}));
