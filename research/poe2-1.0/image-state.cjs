function unavailable(d,id){return d.image_review?.unresolved?.[id]?.status||'';}
function imageUrl(d,id){const m=d.media?.[id];return m&&!d.image_review?.failed_urls?.some(f=>f.url===m.url)?m.url:'';}
function label(status){return status==='no_published_node_art'?'구조 노드':status==='no_dedicated_artwork'?'전용 이미지 미확인':status==='http_failed'?'이미지 링크 오류':'0.5 이미지 미확인';}
module.exports={unavailable,imageUrl,label};
