const NAMES={facebook:"فيسبوك",tiktok:"تيك توك",whatsapp:"واتساب",ads:"إعلان ممول"},FM={hd:"1280×720",sq:"1080×1080",st:"1080×1920",wd:"1200×500"};
let flt={t:"all",k:"all"};
const toast=m=>{const t=document.getElementById("toast");if(!t)return alert(m);t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display="none",5000);};
const HASHES="#ملابس #رجالي #شتوية #ولادي #شبابي";
const cleanCap=p=>{const base=p.cap.replace(/^(إعلان|غلاف|ستوري|🎬)[^\\n]*\\n\\n?/,"").replace(/تعال اليوم[!.،]?/g,"").trim();return base.replace(/(?:#ملابس\\s+#رجالي\\s+#شتوية\\s+#ولادي\\s+#شبابي)+/g,"").trim()+"\\n\\n"+HASHES;};
function build(){
 const g=document.getElementById("grid");if(!g)return;g.innerHTML="";
 POSTS.forEach((p,i)=>{
  if(flt.t!=="all"&&!p.tags.includes(flt.t))return;
  if(flt.k!=="all"&&p.kind!==flt.k&&p.fmt!==flt.k&&!(flt.k==="v2"&&p.v2&&!p.v3)&&!(flt.k==="v3"&&p.v3))return;
  const v=p.kind==="vid",c=document.createElement("article");c.className="card "+p.fmt;
  c.innerHTML=`<div class="view"><div class="scale">${renderPost(p)}</div></div>
  <div class="meta"><div class="badges"><span>#${i+1}</span><span>${v?"🎬 فيديو":"🖼️ صورة"}</span><span>${FM[p.fmt]}</span>${p.tags.map(t=>`<span class="pl">${NAMES[t]}</span>`).join("")}</div>
  <pre class="cap">${cleanCap(p)}</pre>
  <div class="btns"><a class="action-link" href="preview.html?id=${i}">◉ عرض المنشور</a><button data-a="copy" data-i="${i}">📋 نسخ النص</button>${v?`<button data-a="video" data-i="${i}">🎬 تجهيز الفيديو</button>`:`<button data-a="png" data-i="${i}">⬇ تحميل PNG</button>`}</div>
  <div class="publish-wrap"><button class="publish-main" data-a="toggle-publish" aria-expanded="false">نشر <span>⌄</span></button><div class="publish-options" hidden>
   <button class="fb" data-a="share" data-s="fb" data-i="${i}" aria-label="النشر عبر فيسبوك">${IC.fb}</button>
   <button class="tt" data-a="share" data-s="tt" data-i="${i}" aria-label="النشر عبر تيك توك">${IC.tt}</button>
   <button class="wa" data-a="share" data-s="wa" data-i="${i}" aria-label="النشر عبر واتساب">${IC.wa}</button>
  </div></div></div>`;
  g.appendChild(c);
 });fit();
}
function fit(){document.querySelectorAll(".card .view").forEach(v=>{const po=v.querySelector(".post"),s=v.querySelector(".scale");if(!po||!s)return;const k=v.clientWidth/po.offsetWidth;s.style.transform=`scale(${k})`;v.style.height=po.offsetHeight*k+"px";});}
async function getBlob(p){
 const st=document.createElement("div");st.style.cssText="position:fixed;left:-20000px;top:0;width:max-content";st.innerHTML=renderPost(p);document.body.appendChild(st);
 try{await document.fonts.ready;const cv=await html2canvas(st.firstElementChild,{scale:1,useCORS:true,backgroundColor:null});return await new Promise(r=>cv.toBlob(r,"image/png"));}finally{st.remove();}
}
async function getVideo(p,i){
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error("متصفحك لا يدعم تجهيز الفيديو");
 const holder=document.createElement("div");holder.style.cssText="position:fixed;left:-20000px;top:0;width:max-content";holder.innerHTML=renderPost(p);document.body.appendChild(holder);
 const el=holder.firstElementChild;el.classList.add("vid");
 const w=el.offsetWidth,h=el.offsetHeight,cv=document.createElement("canvas");cv.width=w;cv.height=h;const ctx=cv.getContext("2d");
 const stream=cv.captureStream(24),types=["video/mp4;codecs=h264","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];
 const mime=types.find(t=>MediaRecorder.isTypeSupported(t))||"";const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),chunks=[];
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 const done=new Promise((resolve,reject)=>{rec.onerror=()=>reject(rec.error||Error("فشل تسجيل الفيديو"));rec.onstop=()=>resolve(new Blob(chunks,{type:rec.mimeType||"video/webm"}));});
 rec.start();
 try{
  await document.fonts.ready;
  for(let n=0;n<36;n++){const frame=await html2canvas(el,{scale:1,useCORS:true,backgroundColor:"#0b0b0d"});ctx.clearRect(0,0,w,h);ctx.drawImage(frame,0,0,w,h);await new Promise(r=>setTimeout(r,150));}
  rec.stop();return await done;
 }catch(e){if(rec.state!=="inactive")rec.stop();throw e;}
 finally{stream.getTracks().forEach(t=>t.stop());holder.remove();}
}
const dl=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);};
const urls={fb:STORE.fb,tt:"https://www.tiktok.com/upload",wa:"https://wa.me/?text="};
async function publish(i,s){
 const p=POSTS[i],caption=cleanCap(p);let blob,file;
 try{await navigator.clipboard.writeText(caption);}catch(e){}
 try{
  blob=p.kind==="vid"?await getVideo(p,i):await getBlob(p);
  const ext=p.kind==="vid"?(blob.type.includes("mp4")?"mp4":"webm"):"png";
  file=new File([blob],`FOX-${i+1}.${ext}`,{type:blob.type});
 }catch(e){toast("تعذر تجهيز الملف: "+e.message);return;}
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],text:caption,title:"FOX"});return;}catch(e){if(e.name==="AbortError")return;}
 }
 dl(blob,`FOX-${i+1}.${p.kind==="vid"?(blob.type.includes("mp4")?"mp4":"webm"):"png"}`);
 const u=s==="wa"?urls.wa+encodeURIComponent(caption):urls[s];
 window.open(u,"_blank");
 toast("تم نسخ النص وتجهيز الملف. أرفق الملف في المنصة لإكمال النشر.");
}
document.addEventListener("click",async e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.f){const[k,v]=[b.dataset.f,b.dataset.v];flt[k]=v;document.querySelectorAll(`[data-f=${k}]`).forEach(x=>x.classList.toggle("on",x===b));build();return;}
 const i=Number(b.dataset.i),p=POSTS[i],a=b.dataset.a;if(!p)return;
 if(a==="toggle-publish"){const wrap=b.closest(".publish-wrap"),panel=wrap.querySelector(".publish-options"),open=panel.hidden;panel.hidden=!open;b.setAttribute("aria-expanded",String(open));wrap.classList.toggle("opened",open);return;}
 if(a==="copy"){try{await navigator.clipboard.writeText(cleanCap(p));toast("تم نسخ نص المنشور");}catch(e){toast("تعذر نسخ النص");}}
 if(a==="video"||a==="png"){const old=b.textContent;b.disabled=true;b.textContent="جارٍ التجهيز…";try{const blob=a==="video"?await getVideo(p,i):await getBlob(p);const ext=a==="video"?(blob.type.includes("mp4")?"mp4":"webm"):"png";dl(blob,`FOX-${i+1}.${ext}`);toast("تم تجهيز الملف وحفظه");}catch(e){toast("تعذر تجهيز الملف: "+e.message);}b.disabled=false;b.textContent=old;}
 if(a==="share"){b.disabled=true;const old=b.innerHTML;b.textContent="جارٍ التجهيز…";await publish(i,b.dataset.s);b.disabled=false;b.innerHTML=old;}
});
addEventListener("resize",fit);document.fonts.ready.then(build);
