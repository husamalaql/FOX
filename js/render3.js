function renderPost3(p){
 const th=(p.thumbs||[]).map(t=>`<i style="background-image:url(images/${t}.jpg)"></i>`).join("");
 return `<div class="post v3 ${p.fmt} ${p.kind==="vid"?"vid":""}"><div class="dots"></div><div class="bar b1"></div><div class="bar b2"></div>
 <div class="pimg"><div class="im" style="background-image:url(${p.photo.src});background-size:${p.photo.bs||"cover"};background-position:${p.photo.bp||"50% 15%"}"></div></div>
 <div class="lgw">${logo()}</div><div class="k3">${p.kick}</div>
 <div class="dsc"><div class="ban">تخفيضات تصل حتى</div><div class="brush"><b>50%</b></div><div class="tag">%</div></div>
 <div class="wint">❄️ ${p.badge||"ملابس شتوية مميزة"}</div>
 <div class="mk"><div class="ln">✔ أحدث الماركات</div><div class="chs"><span>رجالي</span><span>شبابي</span><span>ولادي</span></div></div>
 <div class="medal"><div>جودة عالية<br><b>وأناقة فاخرة</b></div></div>
 <div class="strip"><div class="th">${th}</div><div class="cats">${p.cats||"ملابس رجالي | شبابي | ولادي"}</div><div class="big3">خصم كبير<br><small>على جميع الأصناف</small></div></div>
 <div class="lc"><div class="pin">📍 ${STORE.loc}</div><div class="cta">تسوق الآن 🛒</div></div>${soc()}<div class="shine"></div></div>`;
}
