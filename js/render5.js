const FOX_ART={
bags:`<svg viewBox="0 0 700 650"><path d="M120 210h460l-35 360H155z" fill="#f7f4ed" stroke="#f89a16" stroke-width="18"/><path d="M235 215v-70a115 115 0 0 1 230 0v70" fill="none" stroke="#fff" stroke-width="25"/><path d="M175 280h350v220H175z" fill="#111"/><text x="350" y="420" text-anchor="middle" font-size="105" font-weight="900" fill="#fff">FOX</text><path d="M175 510h350" stroke="#ff9c18" stroke-width="18"/></svg>`,
hanger:`<svg viewBox="0 0 700 650"><path d="M350 110c-55 0-70 55-25 80 22 13 25 28 25 48" fill="none" stroke="#f9a21a" stroke-width="22" stroke-linecap="round"/><path d="M350 238 80 410h540z" fill="none" stroke="#fff" stroke-width="24" stroke-linejoin="round"/><path d="m190 410 40 180h240l40-180" fill="#e75a0a" stroke="#ffb22d" stroke-width="18"/><path d="m255 430 95 95 95-95" fill="none" stroke="#fff" stroke-width="14"/></svg>`,
fold:`<svg viewBox="0 0 700 650"><path d="m90 420 130-190 170 50-70 210z" fill="#173c69" stroke="#fff" stroke-width="15"/><path d="m240 440 115-220 210 50-65 230z" fill="#e8edf2" stroke="#ff9c18" stroke-width="15"/><path d="m390 465 90-190 140 55-40 170z" fill="#101820" stroke="#fff" stroke-width="15"/><path d="M100 510h520" stroke="#ff9c18" stroke-width="22" stroke-linecap="round"/></svg>`,
jackets:`<svg viewBox="0 0 700 650"><path d="m160 170 100-65 90 65 90-65 100 65 75 145-100 65-45-75v250H230V305l-45 75-100-65z" fill="#111" stroke="#f9a21a" stroke-width="18" stroke-linejoin="round"/><path d="m350 170 0 385M260 110l90 110 90-110" stroke="#fff" stroke-width="18" fill="none"/><circle cx="375" cy="300" r="9" fill="#ff9c18"/><circle cx="375" cy="365" r="9" fill="#ff9c18"/></svg>`,
cart:`<svg viewBox="0 0 700 650"><path d="M85 130h75l65 330h350l70-245H195" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="M235 260h360l-45 150H265z" fill="#f28a12" stroke="#ffbd4a" stroke-width="16"/><path d="m300 260 30 150m90-150 0 150m90-150-25 150" stroke="#fff" stroke-width="12"/><circle cx="280" cy="535" r="42" fill="#ff9c18"/><circle cx="520" cy="535" r="42" fill="#ff9c18"/></svg>`,
shirts:`<svg viewBox="0 0 700 650"><path d="m180 150 95-60 75 65 75-65 95 60 100 120-95 75-55-65v280H230V280l-55 65-95-75z" fill="#f4f0e8" stroke="#f59b19" stroke-width="18" stroke-linejoin="round"/><path d="m275 90 75 95 75-95M350 185v365" fill="none" stroke="#111" stroke-width="16"/><path d="M370 290h95" stroke="#e85d0b" stroke-width="13"/></svg>`,
clock:`<svg viewBox="0 0 700 650"><circle cx="350" cy="320" r="230" fill="#f4f0e8" stroke="#f39a18" stroke-width="28"/><circle cx="350" cy="320" r="16" fill="#111"/><path d="M350 320V165M350 320l120 75" stroke="#111" stroke-width="25" stroke-linecap="round"/><path d="M350 55v40M350 545v40M85 320h40M575 320h40" stroke="#ffad25" stroke-width="18" stroke-linecap="round"/></svg>`,
star:`<svg viewBox="0 0 700 650"><path d="m350 45 78 190 205 15-158 130 50 200-175-110-175 110 50-200L67 250l205-15z" fill="#f59a18" stroke="#fff" stroke-width="18"/><path d="m350 150 48 120 130 10-100 80 32 130-110-70-110 70 32-130-100-80 130-10z" fill="#111"/></svg>`,
people:`<svg viewBox="0 0 700 650"><circle cx="230" cy="190" r="78" fill="#d68b50"/><circle cx="470" cy="190" r="78" fill="#bd7749"/><circle cx="350" cy="300" r="65" fill="#e4ad7c"/><path d="M90 560v-95a140 140 0 0 1 280 0v95M330 560v-75a140 140 0 0 1 280 0v75" fill="#111" stroke="#f59a18" stroke-width="18"/><path d="M265 580v-70a85 85 0 0 1 170 0v70" fill="#f4f0e8" stroke="#fff" stroke-width="16"/></svg>`,
percent:`<svg viewBox="0 0 700 650"><text x="350" y="450" text-anchor="middle" font-size="420" font-weight="900" font-family="Arial" fill="#e3211b" stroke="#fff" stroke-width="16" paint-order="stroke">50%</text><path d="M120 500h460" stroke="#f8a21a" stroke-width="24" stroke-linecap="round"/></svg>`
};
function renderPost5(p){
 const n=FOX_POSTS_3.indexOf(p)+1;
 const ig='<span class="fox5-social ig" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="white" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="white" stroke-width="2"/><circle cx="18" cy="6" r="1.3" fill="white"/></svg></span>';
 return `<div class="post st v5 v5-${p.art}">
 <div class="fox5-rays"></div><div class="fox5-spark s1">✦</div><div class="fox5-spark s2">✧</div>
 <header class="fox5-head"><div class="fox5-logo">${logo()}</div><div class="fox5-brand">مركز FOX<small>للملابس الجاهزة</small></div></header>
 <div class="fox5-kicker">التخفيضات السنوية • تبدأ قريباً</div>
 <div class="fox5-title">${p.headline}</div><div class="fox5-ribbon">${p.ribbon}</div>
 <div class="fox5-art">${FOX_ART[p.art]}</div>
 <div class="fox5-sub">${p.sub}</div>
 <div class="fox5-cats"><span>رجالي</span><span>شبابي</span><span>ولادي</span></div>
 <div class="fox5-off"><small>خصومات تصل حتى</small><b>50<em>%</em></b></div>
 <footer class="fox5-footer"><div class="fox5-address">📍 إب – شارع تعز – جوار المشرقي للهواتف الذكية</div><div class="fox5-phone"><span>واتساب</span><b dir="ltr">967774040209</b></div><div class="fox5-socials"><span class="fox5-social wa">${IC.wa}</span><span class="fox5-social tt">${IC.tt}</span><span class="fox5-social fb">${IC.fb}</span>${ig}</div><div class="fox5-follow">تابعونا على مواقع التواصل</div></footer>
 <div class="fox5-count">${String(n).padStart(2,"0")} / 10</div></div>`;
}
