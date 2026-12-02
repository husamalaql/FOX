const foot=p=>p.foot==="cta"?`<div class="foot"><span class="cta">تسوق الآن ◂</span><span class="loc">📍 ${STORE.short}</span></div>`:`<div class="foot"><span class="cta">تسوق الآن ◂</span><span class="loc">📍 ${STORE.loc}</span>${STORE.phone?`<span class="ph2">${STORE.phone}</span>`:""}</div>`;
function renderPost(p){
 if(p.v5)return renderPost5(p);
 if(p.v4)return renderPost4(p);
 if(p.v3)return renderPost3(p);
 if(p.v2)return renderPost2(p);
 const f=p.photo,bs=f.bs||(f.frame?"cover":"cover"),bp=f.bp||"50% 20%";
 const ph=`<div class="ph ${f.frame?"frame":""}"><div class="phi" style="background-image:url(${f.src});background-size:${bs};background-position:${bp}"></div></div>`;
 const chips=(p.chips||[]).map(c=>`<span class="chip">${c}</span>`).join("");
 const disc=p.big?`<div class="disc"><small>${p.pre}</small><b>${p.big}</b></div>`:"";
 return `<div class="post ${p.fmt}${p.ad?" ad":""} ${p.tone==="y"?"ty":""} ${p.kind==="vid"?"vid":""}">
 <div class="bg"></div>${ph}<div class="shade"></div><div class="str s1"></div><div class="str s2"></div>
 <div class="top">${logo()}</div>
 <div class="body"><div class="kick">${p.kick}</div><h2>${p.title}</h2>${disc}${p.sub?`<div class="sub">${p.sub}</div>`:""}${chips?`<div class="chips">${chips}</div>`:""}</div>
 ${foot(p)}${soc()}<div class="shine"></div></div>`;
}
