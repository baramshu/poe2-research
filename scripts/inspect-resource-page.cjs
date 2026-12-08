// Explicit read-only metadata collection. Public PoE2 resources only; never runs during build.
const fs=require('node:fs'),path=require('node:path'),a=require('node:assert/strict');
const allowed=u=>u.protocol==='https:'&&(/^mobalytics\.gg$/.test(u.hostname)&&u.pathname.startsWith('/poe-2/')||/^(www\.)?maxroll\.gg$/.test(u.hostname)&&u.pathname.startsWith('/poe2/')||u.hostname==='poe2.infinitybuilds.gg'||u.hostname==='reims.tistory.com');
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
async function main(){const u=new URL(process.argv[2]);a(allowed(u),'PoE2 URL outside selected sources');let current=u,response;
 for(let i=0;i<5;i++){response=await fetch(current,{redirect:'manual',signal:AbortSignal.timeout(30000)});if(response.status<300||response.status>=400)break;current=new URL(response.headers.get('location'),current);a(allowed(current),'redirect outside selected sources');}
 const html=await response.text(),meta={};for(const m of html.matchAll(/<meta\b[^>]*>/gi)){const attrs={};for(const x of m[0].matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g))attrs[x[1].toLowerCase()]=decode(x[2]);const key=attrs.property||attrs.name;if(key&&attrs.content)meta[key]=attrs.content;}
 const record={url:u.href,final_url:current.href,status:response.status,checked_at:new Date().toISOString(),title:decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||''),meta};
 const dir=path.resolve(__dirname,'../artifacts/related-resources');fs.mkdirSync(dir,{recursive:true});const filename=Buffer.from(u.href).toString('base64url');fs.writeFileSync(path.join(dir,filename+'.json'),JSON.stringify(record,null,2));fs.writeFileSync(path.join(dir,filename+'.html'),html);
 console.log(JSON.stringify({url:record.url,status:record.status,title:record.title,thumbnail:meta['og:image']||meta['twitter:image']||null,published:meta['article:published_time'],modified:meta['article:modified_time']}));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
