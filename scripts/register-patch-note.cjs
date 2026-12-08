// Explicit reviewed-draft registration. Does not alter entity effects or deploy.
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict'),crypto=require('node:crypto');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const numbers=s=>(s.match(/[-+]?\d+(?:[,.]\d+)*(?:[–—-]\d+(?:[,.]\d+)*)?%?/g)||[]).sort();
function validate(note){
 a.match(note.id,/^patch-\d+$/);a.equal(note.url,'https://pathofexile2.com/community/post/'+note.id.slice(6));
 a(note.version&&Number.isFinite(Date.parse(note.published_at))&&Number.isFinite(Date.parse(note.checked_at)));
 a.equal(note.translation.official,false);a(note.translation.provider);a(note.blocks.length);
 const ids=new Set();for(const b of note.blocks){a(!ids.has(b.id),'duplicate block '+b.id);ids.add(b.id);if(b.en?.trim()){
  a(b.ko?.trim(),'missing Korean '+b.id);a(!/⟦/.test(b.ko),'unrestored token '+b.id);
  a.deepEqual(numbers(b.ko),numbers(b.en),'numeric mismatch '+b.id);a(b.translation_review,'missing review status '+b.id);
 }}
 a.equal(digest(note.blocks.map(b=>b.en||'').join('')),note.source_text_sha256,'English text checksum');
}
function main(){const file=process.argv[2],sourceId=process.argv[3];a(file&&sourceId,'Usage: node scripts/register-patch-note.cjs <reviewed.json> <source ID>');const note=JSON.parse(fs.readFileSync(file,'utf8'));validate(note);
 const target=path.resolve(__dirname,'../research/poe2-1.0/data.json'),d=JSON.parse(fs.readFileSync(target,'utf8')),source=d.sources.find(s=>s.id===sourceId);a(source&&source.url===note.url,'register official source metadata first');
 note.source=sourceId;const notes=d.patch_notes?.notes||[],previous=notes.find(n=>n.id===note.id);a(!previous||previous.content_sha256===note.content_sha256,'Original revised: review block mappings and archive previous content before replacing');
 d.patch_notes={...(d.patch_notes||{}),notes:[note,...notes.filter(n=>n.id!==note.id)].sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at))};
 fs.writeFileSync(target,JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify({registered:note.id,versions:d.patch_notes.notes.length}));
}
if(require.main===module)try{main();}catch(e){console.error(e.message);process.exitCode=1;}module.exports={validate};
