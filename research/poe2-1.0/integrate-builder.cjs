const fs=require('fs'),path=require('path'),file=path.join(__dirname,'presentation.cjs');let s=fs.readFileSync(file,'utf8');
if(s.includes('const builderView=')){console.log('already integrated');process.exit(0)}
function replace(old,next){if(!s.includes(old))throw Error('missing integration point '+old.slice(0,80));s=s.replace(old,next)}
replace(" const reading=require('./reading-guide.cjs');"," const reading=require('./reading-guide.cjs');\n const builderView=require('./builder-view.cjs'),builderTables=require('./builder-tables.cjs');");
replace("const k=col++;if(k!==1||prefix==='catalog'||prefix==='db'||text(body).length<120)","const k=col++;if(k!==1||['catalog','db','unique','claim'].includes(prefix)||text(body).length<120)");
replace('reading.trimIntro(section(id),prefix)','reading.trimIntro(builderTables(section(id),prefix,d,{esc,refs,badge}),prefix)');
replace(' const summary=`',' const legacySummary=`');
replace(' // Ascendancy material'," const summary=builderView.home(d,{esc,refs});\n // Ascendancy material");
replace("['summary','요약',summary],['classes'","['summary','홈',summary],['classes'");
replace("['gems','스킬·보조',parts.catalog+collapse('연계 메커니즘·검증 질문',section('combos'))]","['gems','스킬·보조',parts.catalog+collapse('연계 메커니즘·검증 질문',section('combos'))],['mechanics','메커니즘 분석',builderView.notes(d,{esc,refs})]");
replace("['database','DB 점검'","['database','DB 자료'");
replace("['claims','정보 원장'","['claims','패치·공개 정보'");
replace(" const head=html.slice", " const head=html.slice");
replace(' return head+`<body>', ' const result=head+`<body>');
replace("</script></body></html>`;\n};","</script></body></html>`;\n return builderView.enhance(result,d,{esc},mode);\n};");
fs.writeFileSync(file,s);console.log('presentation integrated');
