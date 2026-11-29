// نسخ الإعلان 1200×628 (النسبة القياسية لإعلانات فيسبوك). الأصل 1200×500 يبقى كغلاف.
(()=>{const body=p=>p.cap.replace(/^(إعلان|غلاف|ستوري|🎬)[^\n]*\n\n?/,"").trim(),add=[];
POSTS.forEach(p=>{
 if(p.fmt!=="wd")return;
 if(p.kind==="vid"){p.ad=1;p.cap="🎬 إعلان فيديو أفقي 1200×628\n\n"+body(p);return;}
 add.push({...p,ad:1,tags:["ads","facebook"],cap:"إعلان ممول 1200×628 — زر الحث: تسوق الآن\n\n"+body(p)});
 p.tags=p.tags.filter(t=>t!=="ads");if(!p.tags.includes("facebook"))p.tags.push("facebook");
 p.cap="غلاف 1200×500\n\n"+body(p);
});
POSTS.push(...add);})();
