function renderPost4(p){
 const n=FOX_NEW, idx=FOX_POSTS.indexOf(p)+1;
 const insta='<span class="fox-social ig" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="white" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="white" stroke-width="2"/><circle cx="18" cy="6" r="1.3" fill="white"/></svg></span>';
 const socials='<div class="fox-socials"><span class="fox-social wa">'+IC.wa+'</span><span class="fox-social tt">'+IC.tt+'</span><span class="fox-social fb">'+IC.fb+'</span>'+insta+'</div>';
 return `<div class="post v4 fox-${p.layout}">
 <div class="fox-glow"></div><div class="fox-orbit"></div>
 <div class="fox-brand"><div class="fox-mark">${logo()}</div><div class="fox-name">مركز FOX <b>للملابس الجاهزة</b></div></div>
 <div class="fox-photo" style="background-image:url('${p.photo}')"></div><div class="fox-photo-shade"></div>
 <div class="fox-copy"><div class="fox-kicker">تخفيضات سنوية • تبدأ قريباً</div><h2>${p.headline}</h2><div class="fox-accent">${p.accent}</div><p>${p.sub}</p>
 <div class="fox-cats"><span>رجالي</span><span>شبابي</span><span>ولادي</span></div>
 <div class="fox-discount"><small>خصومات تصل حتى</small><strong>50<em>%</em></strong></div>
 </div>
 <div class="fox-footer"><div class="fox-address">📍 ${n.address}</div><div class="fox-contact"><span>واتساب</span><b dir="ltr">${n.phone}</b></div>${socials}<div class="fox-follow">تابعونا على منصات التواصل</div></div>
 <div class="fox-index">${String(idx).padStart(2,"0")} / 10</div>
 </div>`;
}
