// Presentation groups follow source order and hierarchy; source blocks stay intact.
(function(root){
 function groups(blocks){const out=[];for(let i=0;i<blocks.length;i++){
  const b=blocks[i],row={blocks:[b]};out.push(row);if(b.kind!=='paragraph')continue;
  const item=/^(?:New|Reworked|Rebalanced) Unique item:/i.test(b.en||''),key=(b.en||'').match(/^([^:]{1,90}):/)?.[1];
  while(i+1<blocks.length){const next=blocks[i+1];if(next.kind!=='paragraph')break;
   const same=!item&&key&&(next.en||'').startsWith(key+':')&&next.depth===b.depth;
   if(!(item&&next.depth>b.depth)&&!same)break;row.blocks.push(next);i++;
  }
 }return out;}
 if(typeof module==='object'&&module.exports)module.exports={groups};else root.PoE2PatchLayout={groups};
})(typeof window==='undefined'?globalThis:window);
