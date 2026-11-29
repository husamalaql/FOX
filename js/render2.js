function renderPost2(p){
 const f=p.photo,img=`<div class="im" style="background-image:url(${f.src});background-size:${f.bs||"cover"};background-position:${f.bp||"50% 15%"}"></div>`;
 const pic=p.theme==="h"?`<div class="hexw"><div class="hex"><div class="hexi">${img}<div class="lines"></div></div></div></div>`
  :`<div class="ang2"></div><div class="angle"><div class="angi">${img}</div></div><div class="tri t1"></div><div class="tri t2"></div>`;
 return `<div class="post v2 ${p.fmt} th${p.theme} ${p.kind==="vid"?"vid":""}"><div class="dots"></div><div class="bar b1"></div><div class="bar b2"></div><div class="xs">✕✕✕✕✕✕<br>✕✕✕✕✕✕</div>${pic}
 <div class="lgw">${logo()}</div>
 <div class="tx"><div class="k">${p.kick}</div><h2>${p.t1}<br><em>${p.t2}</em></h2><p>${p.sub}</p>
 <div class="row"><div class="off"><small>خصم يصل إلى</small><b>50%</b></div><div class="btn">تسوق الآن ◂</div></div>
 <div class="web">📍 ${STORE.loc}${STORE.phone?" • "+STORE.phone:""}</div></div>${soc()}<div class="shine"></div></div>`;
}
