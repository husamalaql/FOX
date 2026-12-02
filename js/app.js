const NAMES={facebook:"فيسبوك",tiktok:"تيك توك",whatsapp:"واتساب",ads:"إعلان ممول"},FM={hd:"1280×720",sq:"1080×1080",st:"1080×1920",wd:"1200×500"};
const fmLabel=p=>p.fmt==="wd"?(p.ad?"1200×628 إعلان":"1200×500 غلاف"):FM[p.fmt];
const dims=p=>p.v5?[720,1920]:p.fmt==="wd"?[1200,p.ad?628:500]:p.fmt==="sq"?[1080,1080]:p.fmt==="st"?[1080,1920]:[1280,720];
let io=null;
let flt={t:"all",k:"all"};
const toast=m=>{const t=document.getElementById("toast");if(!t)return alert(m);t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display="none",5000);};
const cleanCap=p=>p.cap.replace(/^(إعلان|غلاف|ستوري|🎬)[^\n]*\n\n?/,"").trim();
function build(){
 const g=document.getElementById("grid");if(!g)return;g.innerHTML="";
 POSTS.forEach((p,i)=>{
  if(flt.t!=="all"&&!p.tags.includes(flt.t))return;
  if(flt.k!=="all"&&p.kind!==flt.k&&p.fmt!==flt.k&&!(flt.k==="v2"&&p.v2&&!p.v3)&&!(flt.k==="v3"&&p.v3)&&!(flt.k==="v4"&&p.v4)&&!(flt.k==="v5"&&p.v5))return;
  const v=p.kind==="vid",c=document.createElement("article");c.className="card "+p.fmt;
  c.innerHTML=`<div class="view" data-i="${i}" style="aspect-ratio:${dims(p).join("/")}"><div class="scale"></div></div>
  <div class="meta"><div class="badges"><span>#${i+1}</span><span>${v?"🎬 فيديو":"🖼️ صورة"}</span><span>${fmLabel(p)}</span>${p.tags.map(t=>`<span class="pl">${NAMES[t]}</span>`).join("")}</div>
  <pre class="cap">${cleanCap(p)}</pre>
  <div class="btns"><a class="action-link" href="preview.html?id=${i}">◉ عرض المنشور</a></div>
</div>`;
  g.appendChild(c);
 });
 if(io)io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const v=e.target;v.querySelector(".scale").innerHTML=renderPost(POSTS[+v.dataset.i]);fit();io.unobserve(v);}),{rootMargin:"700px"});
 g.querySelectorAll(".view").forEach(v=>io.observe(v));
}
function fit(){document.querySelectorAll(".card .view").forEach(v=>{const po=v.querySelector(".post"),s=v.querySelector(".scale");if(!po||!s)return;const k=v.clientWidth/po.offsetWidth;s.style.transform=`scale(${k})`;v.style.height=po.offsetHeight*k+"px";});}
async function getBlob(p){
 const st=document.createElement("div");st.style.cssText="position:fixed;left:-20000px;top:0;width:max-content";st.innerHTML=renderPost(p);document.body.appendChild(st);
 try{await document.fonts.ready;const cv=await html2canvas(st.firstElementChild,{scale:1,useCORS:true,backgroundColor:null});return await new Promise(r=>cv.toBlob(r,"image/png"));}finally{st.remove();}
}
async function getVideo(p,i){
 const r=await fetch("videos/FOX-"+(i+1)+".mp4");
 if(!r.ok)throw Error("ملف الفيديو غير موجود في مجلد videos");
 return new Blob([await r.blob()],{type:"video/mp4"});
}
const dl=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);};
const urls={fb:STORE.fb,tt:"https://www.tiktok.com/upload",wa:"https://wa.me/?text="};
async function publish(i,s){
 const p=POSTS[i],caption=cleanCap(p);
 let blob;
 try{
  toast("جارٍ تجهيز المنشور للمشاركة…");
  blob=p.kind==="vid"?await getVideo(p,i):await getBlob(p);
 }catch(e){toast("تعذر تجهيز الملف: "+e.message);return;}
 const ext=p.kind==="vid"?(blob.type.includes("mp4")?"mp4":"webm"):"png";
 const mime=blob.type||(p.kind==="vid"?"video/webm":"image/png");
 const file=new File([blob],`FOX-${i+1}.${ext}`,{type:mime});
 /* Native file sharing sends the actual media and caption in one share action.
    The operating system lets the user choose the destination app. */
 if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
  try{
   await navigator.share({files:[file],title:"منشور مركز FOX",text:caption});
   toast("تم تسليم المنشور إلى نافذة المشاركة. اختر التطبيق وأكمل النشر داخله.");
   return;
  }catch(e){
   if(e&&e.name==="AbortError"){toast("تم إلغاء المشاركة.");return;}
   /* If native sharing fails, continue with the compatible download/open flow. */
  }
 }
 try{await navigator.clipboard.writeText(caption);}catch(e){}
 dl(blob,file.name);
 const target=s==="fb"
  ?STORE.fb
  :s==="tt"
   ?"https://www.tiktok.com/upload"
   :urls.wa+encodeURIComponent(caption);
 const popup=window.open(target,"_blank");
 if(!popup)location.href=target;
 toast(s==="fb"?"تم تحميل الملف ونسخ النص وفتح صفحتك: أنشئ منشوراً جديداً، ألصق النص وأرفق الملف.":s==="tt"?"تم تحميل الملف ونسخ النص: ارفع الملف في تيك توك والصق النص.":"تم تحميل الملف: اختر جهة الاتصال أو القناة وأرفقه مع النص.");
}
document.addEventListener("click",async e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.f){const[k,v]=[b.dataset.f,b.dataset.v];flt[k]=v;document.querySelectorAll(`[data-f=${k}]`).forEach(x=>x.classList.toggle("on",x===b));build();return;}
 const a=b.dataset.a;
 if(a==="toggle-publish"){const wrap=b.closest(".publish-wrap"),panel=wrap.querySelector(".publish-options"),open=panel.hidden;panel.hidden=!open;b.setAttribute("aria-expanded",String(open));wrap.classList.toggle("opened",open);return;}
 const i=Number(b.dataset.i),p=POSTS[i];if(!p)return;
 if(a==="copy"){try{await navigator.clipboard.writeText(cleanCap(p));toast("تم نسخ نص المنشور");}catch(e){toast("تعذر نسخ النص");}}
 if(a==="video"||a==="png"){const old=b.textContent;b.disabled=true;b.textContent="جارٍ التجهيز…";try{const blob=a==="video"?await getVideo(p,i):await getBlob(p);const ext=a==="video"?(blob.type.includes("mp4")?"mp4":"webm"):"png";dl(blob,`FOX-${i+1}.${ext}`);toast("تم تجهيز الملف وحفظه");}catch(e){toast("تعذر تجهيز الملف: "+e.message);}b.disabled=false;b.textContent=old;}
 if(a==="share"){b.disabled=true;const old=b.innerHTML;b.textContent="جارٍ التجهيز…";await publish(i,b.dataset.s);b.disabled=false;b.innerHTML=old;}
});
addEventListener("resize",fit);document.fonts.ready.then(build);
