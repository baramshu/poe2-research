const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=__dirname,d=require('./data.json'),out=path.join(root,'site');fs.mkdirSync(out,{recursive:true});
require('./source-scope.cjs').assertPoe2Scope(d);
const names=[['report.html','index.html'],['uniques.html','uniques.html'],['glossary.html','glossary.html']];
const changes='<section id="maintenance"><h2>갱신 기록</h2>'+d.changelog.map(c=>'<p><b>'+String(c.date).replace(/</g,'&lt;')+'</b> '+String(c.summary).replace(/</g,'&lt;')+'</p>').join('')+'</section>';
const manifest=[];
for(const [source,name] of names){let html=fs.readFileSync(path.join(root,source),'utf8').replace(/<section id="maintenance">[\s\S]*?<\/section>/,changes);html=html.replace('</footer>','<p>DB 자료 출처: <a href="https://poe2db.tw/">PoE2DB</a> · 해당 사이트의 위키 콘텐츠 표시 라이선스: <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/">CC BY-NC-SA 3.0</a>. 게임 데이터와 원문 권리는 각 권리자에게 있습니다.</p></footer>');if(/C:\\|OneDrive|kmj98|baramshu@|file:\/\//i.test(html))throw Error('Local or personal metadata found in '+name);fs.writeFileSync(path.join(out,name),html);manifest.push({path:name,bytes:Buffer.byteLength(html),sha256:crypto.createHash('sha256').update(html).digest('hex')});}
for(const asset of require('./mod-search.cjs').assets(d)){
 fs.writeFileSync(path.join(out,asset.name),asset.text);manifest.push({path:asset.name,bytes:Buffer.byteLength(asset.text),sha256:asset.sha256});
}
fs.writeFileSync(path.join(out,'.nojekyll'),'');
fs.writeFileSync(path.join(out,'README.md'),'# PoE2 1.0 공개 정보 보고서\n\n정보 기준: '+d.checked_at+'\n\n- index.html: 주제별 탭, 검색, 기본 10개 페이지 나누기\n- uniques.html: 고유 아이템 전용\n- glossary.html: 한영 용어집\n\n기본 HTML은 별도 백엔드 없이 작동합니다. 아이템 속성 검색은 함께 배포한 mod-search-v<version>.json을 HTTP/HTTPS로 불러옵니다. 출처 링크에는 인터넷 연결이 필요합니다.\n\n## GitHub Pages 배포\n\n이 폴더의 파일을 공개 저장소의 main 브랜치 최상위에 올립니다. Settings → Pages → Build and deployment에서 Deploy from a branch를 선택하고 main / (root)로 저장합니다. 배포 완료 후 Pages에 표시된 URL을 사용하세요.\n\n공식 안내: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site\n\n공개 예고·이전 DB·미확인 정보를 구분한 비공식 조사 문서입니다. 최종 게임 데이터·드롭 확률·성능을 보증하지 않습니다. 원문은 각 항목의 출처 링크를 참고하세요.\n');
fs.writeFileSync(path.join(root,'site-manifest.json'),JSON.stringify({checked_at:d.checked_at,files:manifest,deploy_status:'prepared: verify remote deployment status in deployment.json'},null,2)+'\n');
console.log(JSON.stringify({site:out,files:manifest}));
