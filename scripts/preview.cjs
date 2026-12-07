const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../research/poe2-1.0/site');
const allowed=new Set(['index.html','glossary.html','uniques.html',...JSON.parse(fs.readFileSync(path.join(root,'../site-manifest.json'),'utf8')).files.map(x=>x.path).filter(x=>/^mod-search-v\d+\.\d+(?:\.\d+)?\.json$/.test(x))]);
if(!fs.existsSync(path.join(root,'index.html')))throw Error('Run npm run check first.');
const server=http.createServer((req,res)=>{
 let name;try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'')||'index.html';}catch{res.writeHead(400).end();return;}
 if(!allowed.has(name)||!fs.existsSync(path.join(root,name))){res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':name.endsWith('.json')?'application/json; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-store'});
 fs.createReadStream(path.join(root,name)).pipe(res);
});
server.listen(4173,'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:4173 (Ctrl+C to stop)'));
