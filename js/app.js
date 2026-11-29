const NAMES={facebook:"فيسبوك",tiktok:"تيك توك",whatsapp:"واتساب",ads:"إعلان ممول"},FM={hd:"1280×720",sq:"1080×1080",st:"1080×1920",wd:"1200×628"};
let flt={t:"all",k:"all"};
const toast=m=>{const t=document.getElementById("toast");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display="none",5000);};
const cleanCap=p=>p.cap.replace(/^(إعلان|غلاف|ستوري|🎬)[^\n]*\n\n?/,"").trim();
function build(){
 const g=document.getElementById("grid");g.innerHTML="";
 POSTS.forEach((p,i)=>{
  if(flt.t!=="all"&&!p.tags.includes(flt.t))return;
  if(flt.k!=="all"&&p.kind!==flt.k&&p.fmt!==flt.k&&!(flt.k==="v2"&&p.v2&&!p.v3)&&!(flt.k==="v3"&&p.v3))return;
  const v=p.kind==="vid",c=document.createElement("article");c.className="card "+p.fmt;
  c.innerHTML=`<div class="view"><div class="scale">${renderPost(p)}</div></div>
  <div class="meta"><div class="badges"><span>#${i+1}</span><span>${v?"🎬 فيديو":"🖼️ صورة"}</span><span>${FM[p.fmt]}</span>${p.tags.map(t=>`<span class="pl">${NAMES[t]}</span>`).join("")}</div>
  <pre class="cap">${p.cap}</pre>
  <div class="btns"><button data-a="copy" data-i="${i}">📋 نسخ النص</button>${v?`<button data-a="rec" data-i="${i}">⏺ تسجيل فيديو (9 ث)</button><button data-a="full" data-i="${i}">⛶ ملء الشاشة</button>`:`<button data-a="png" data-i="${i}">⬇ تحميل PNG</button>`}</div>
  <div class="sh"><button class="nt" data-a="share" data-s="native" data-i="${i}">📤 نشر سريع</button><button class="fb" data-a="share" data-s="fb" data-i="${i}">فيسبوك</button><button class="wa" data-a="share" data-s="wa" data-i="${i}">واتساب</button><button class="tt" data-a="share" data-s="tt" data-i="${i}">تيك توك</button></div></div>`;
  g.appendChild(c);
 });fit();
}
function fit(){document.querySelectorAll(".card .view").forEach(v=>{const po=v.querySelector(".post"),s=v.querySelector(".scale"),w=po.offsetWidth,h=po.offsetHeight,k=v.clientWidth/w;s.style.transform=`scale(${k})`;v.style.height=h*k+"px";});}
async function getBlob(p){
 const st=document.createElement("div");st.style.cssText="position:fixed;left:-99999px;top:0";st.innerHTML=renderPost(p);document.body.appendChild(st);
 try{await document.fonts.ready;const cv=await html2canvas(st.firstElementChild,{scale:1,useCORS:true,backgroundColor:null});return await new Promise(r=>cv.toBlob(r,"image/png"));}finally{st.remove();}
}
const dl=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);};
async function share(i,s){
 const p=POSTS[i],text=cleanCap(p);let blob=null,file=null;
 try{await navigator.clipboard.writeText(text);}catch(e){}
 if(p.kind!=="vid"){try{blob=await getBlob(p);file=new File([blob],`FOX-post-${i+1}.png`,{type:"image/png"});}catch(e){toast("افتح الصفحة عبر رابط GitHub Pages ليعمل تجهيز الصورة");}}
 if(file&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text,title:"FOX"});return;}catch(e){if(e.name==="AbortError")return;}}
 if(blob)dl(blob,`FOX-post-${i+1}.png`);
 const U={fb:STORE.fb,tt:"https://www.tiktok.com/upload",wa:"https://wa.me/?text="+encodeURIComponent(text)};
 if(s==="native"){if(navigator.share&&!file){try{await navigator.share({text,title:"FOX"});return;}catch(e){}}toast("تم نسخ النص"+(blob?" وتنزيل الصورة":"")+" — اختر المنصة من الأزرار");return;}
 const msg={fb:"تم نسخ النص وتنزيل الصورة — في صفحتك: أنشئ منشوراً والصق النص وأرفق الصورة",tt:"تم نسخ النص — ارفع الصورة/الفيديو في تيك توك والصق النص",wa:"اختر جهة الاتصال أو القناة — أرفق الصورة المنزّلة"}[s];
 toast(msg);window.open(U[s],"_blank");
}
async function rec(i,b){
 try{const stream=await navigator.mediaDevices.getDisplayMedia({video:true,preferCurrentTab:true});
  const view=b.closest(".card").querySelector(".view");await view.requestFullscreen().catch(()=>{});
  const ch=[],r=new MediaRecorder(stream,{mimeType:"video/webm"});r.ondataavailable=e=>ch.push(e.data);
  r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());document.fullscreenElement&&document.exitFullscreen();dl(new Blob(ch,{type:"video/webm"}),`FOX-video-${i+1}.webm`);toast("تم حفظ الفيديو");};
  r.start();setTimeout(()=>r.stop(),9500);
 }catch(e){toast("التسجيل يعمل على متصفح كروم بالحاسوب — أو سجّل الشاشة من هاتفك بعد ملء الشاشة");}
}
document.addEventListener("click",async e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.f){const[k,v]=[b.dataset.f,b.dataset.v];flt[k]=v;document.querySelectorAll(`[data-f=${k}]`).forEach(x=>x.classList.toggle("on",x===b));build();return;}
 const i=+b.dataset.i,p=POSTS[i],a=b.dataset.a;
 if(a==="copy"){await navigator.clipboard.writeText(cleanCap(p));toast("تم نسخ نص المنشور ✓");}
 if(a==="full"){b.closest(".card").querySelector(".view").requestFullscreen?.();}
 if(a==="rec")rec(i,b);
 if(a==="share"){b.disabled=true;await share(i,b.dataset.s);b.disabled=false;}
 if(a==="png"){b.textContent="جارٍ التجهيز…";try{dl(await getBlob(p),`FOX-post-${i+1}.png`);}catch(x){toast("افتح الصفحة عبر GitHub Pages لتفعيل التحميل");}b.textContent="⬇ تحميل PNG";}
});
addEventListener("resize",fit);document.fonts.ready.then(build);
