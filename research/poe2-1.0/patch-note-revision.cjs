const a=require('node:assert/strict');
function apply(d,r){
 const current=d.patch_notes.notes.find(n=>n.id===r.id);a(current,'unknown note');
 if(current.content_sha256===r.after_sha256){a.deepEqual(current.blocks.map(b=>b.id),r.order,'revision source order changed');for(const b of r.blocks)a.equal(current.blocks.find(x=>x.id===b.id)?.en,b.en,'translation refresh must retain reviewed English '+b.id);}
 else a.equal(current.content_sha256,r.before_sha256,'reviewed revision base changed');
 const blocks=new Map(current.blocks.map(b=>[b.id,b]));for(const b of r.blocks)blocks.set(b.id,b);
 a.equal(new Set(r.order).size,r.order.length);const note={...current,...r.metadata,blocks:r.order.map(id=>{a(blocks.has(id),'unknown block '+id);return blocks.get(id);})};
 require('../../scripts/register-patch-note.cjs').validate(note);Object.assign(current,note);
}
module.exports={apply};
