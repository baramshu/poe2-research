// Read-only official importer. Explicit URL invocation; no background polling.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),a=require('node:assert/strict');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
function normalize(data){
 a.equal(data.type,'patch_notes');a.equal(data.locale,'en_US');a.equal(data.author?.staff,true);a.match(data.title,/\d+\.\d+\.\d+[a-z]?/i);
 const blocks=[];let section='intro',subsection='',depth=0;
 function text(n){return n.text||(n.content||[]).map(text).join('');}
 function visit(n){
  if(n.type==='heading'||n.type==='paragraph'){
   const en=text(n);if(n.type==='heading'&&n.attrs.level===2){section=en;subsection='';}else if(n.type==='heading'&&n.attrs.level===3)subsection=en;
   const links=[];function marks(x){for(const m of x.marks||[])if(m.type==='link'&&m.attrs?.href&&/^https:\/\//.test(m.attrs.href))links.push(m.attrs.href);for(const c of x.content||[])marks(c);}marks(n);
   const images=[];function embedded(x){if(x.type==='image'&&x.attrs?.src)images.push({src:x.attrs.src.trim(),alt:x.attrs.alt||''});for(const c of x.content||[])embedded(c);}embedded(n);
   blocks.push({id:'O'+String(blocks.length+1).padStart(4,'0'),kind:n.type,level:n.attrs?.level||0,depth,section,subsection,en,links:[...new Set(links)],...(images.length?{images}:{})});return;
  }
  if(n.type==='image'){blocks.push({id:'O'+String(blocks.length+1).padStart(4,'0'),kind:'image',section,subsection,src:n.attrs?.src||'',alt:n.attrs?.alt||''});return;}
  if(n.type==='listItem')depth++;for(const c of n.content||[])visit(c);if(n.type==='listItem')depth--;
 }visit(data.content);
 const allText=n=>(n.text||'')+(n.content||[]).map(allText).join('');
 a.equal(blocks.filter(x=>x.en!==undefined).map(x=>x.en).join(''),allText(data.content),'all source text retained');
 return {id:'patch-'+data.id,version:(data.title.match(/\d+\.\d+\.\d+[a-z]?/i)||[])[0],title:data.title,url:'https://pathofexile2.com/community/post/'+data.id,api_url:'https://pathofexile2.com/internal-api/community/posts/'+data.id,author:data.author.name,published_at:data.createTime,modified_at:null,checked_at:new Date().toISOString(),content_sha256:digest(JSON.stringify(data.content)),source_text_sha256:digest(allText(data.content)),source:null,translation:{method:'자동 번역 · PoE2DB 용어 치환 · 문단별 검수 상태 참조',official:false},blocks};
}
async function main(){const u=new URL(process.argv[2]||'');a.equal(u.protocol,'https:');a.equal(u.hostname,'pathofexile2.com');a.match(u.pathname,/^\/community\/post\/\d+$/);const id=u.pathname.split('/').at(-1),r=await fetch('https://pathofexile2.com/internal-api/community/posts/'+id);a(r.ok,'official HTTP '+r.status);const body=await r.json(),note=normalize(body.data),dir=path.resolve(__dirname,'../artifacts/official-patch');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(note,null,2)+'\n');console.log(JSON.stringify({id:note.id,title:note.title,blocks:note.blocks.length,sections:note.blocks.filter(b=>b.level===2).length,sha256:note.content_sha256}));}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});module.exports={normalize};
