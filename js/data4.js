// سلسلة ٤: أشخاص مدموجون مع صور المحل
const M=(f,bp)=>({src:"images/"+f+".jpg",bs:"cover",bp:bp||"50% 50%"});
const S4=[
{fmt:"sq",kind:"img",tags:["facebook","tiktok","whatsapp"],kick:"بداية عام جديد.. بأسلوب أروع",title:"أناقة تجمع العائلة",pre:"تخفيضات تصل حتى",big:"50%",foot:"loc",photo:M("mix-team-hall","50% 55%"),
cap:"👨‍👦‍👦🏬 من قلب مركز FOX.. أناقة تجمع العائلة كلها!\n\n🎉 بداية عام جديد.. بأسلوب أروع\n🔥 تخفيضات تصل حتى 50% على الرجالي والشبابي والولادي\n❄️ تشكيلة متنوعة وتشكيلة مميزة من أفضل الماركات\n\n🛍️ تعالوا اليوم واختاروا الأجمل!"+SIG+"\n\n"+H},
{fmt:"st",kind:"img",tags:["tiktok","whatsapp","facebook"],kick:"عالم الأولاد",title:"فرحة الشتاء لأطفالكم",pre:"خصم يصل إلى",big:"50%",sub:"ملابس شتوية دافئة وأنيقة",foot:"loc",photo:M("mix-boy-casual","60% 50%"),
cap:"💛🧒 فرحة الشتاء لأطفالكم في FOX!\n\nملابس ولادي شتوية دافئة وأنيقة ❄️\n💥 خصم يصل إلى 50% بمناسبة بداية العام"+SIG},
{fmt:"wd",kind:"img",tags:["ads","facebook"],kick:"الأناقة الرجالية",title:"ستايل لا يُنسى",pre:"تخفيضات تصل حتى",big:"50%",foot:"loc",photo:{src:"images/mix-man-hall.jpg",frame:1,bs:"cover",bp:"35% 50%"},
cap:"إعلان ممول أفقي.\n\n🖤👔 ستايل لا يُنسى.. من FOX!\n🔥 تخفيضات تصل حتى 50% بمناسبة بداية العام"+SIG},
{fmt:"sq",theme:"h",v2:1,kind:"img",tags:["facebook","tiktok","whatsapp"],photo:{src:"images/mix-teen-jackets.jpg",bp:"50% 45%"},kick:"ستايل الشباب",t1:"الجاكيتات",t2:"بخصم كبير",sub:"أحدث الجاكيتات الشبابية",
cap:"😎🧥 الجاكيتات بخصم كبير!\n\n🔥 تخفيضات تصل حتى 50% للشباب في FOX\n📲 شارك المنشور مع أصدقائك!"+SIG+"\n\n"+H},
{fmt:"hd",theme:"f",v2:1,kind:"img",tags:["ads","facebook"],photo:{src:"images/mix-team-wide.jpg",bp:"50% 60%"},kick:"عرض بداية العام",t1:"تشكيلة ضخمة",t2:"لكل العائلة",sub:"رجالي • شبابي • ولادي بجودة عالية وأناقة فاخرة",
cap:"إعلان ممول 16:9\n\n🏬✨ تشكيلة ضخمة لكل العائلة في مركز FOX\n🔥 تخفيضات تصل حتى 50%"+SIG},
{fmt:"sq",v3:1,v2:1,kind:"img",photo:{src:"images/mix-man-coats.jpg",bp:"60% 45%"},thumbs:["shop-knit","shop-hall","shop-aisle"],kick:"عرض FOX",badge:"معاطف وجاكيتات",tags:["facebook","tiktok","whatsapp"],
cap:"🧥❄️ عرض FOX في FOX!\n\n🔥 خصم يصل إلى 50% على المعاطف والجاكيتات\n👑 جودة عالية وأناقة فاخرة"+SIG+"\n\n"+H},
{fmt:"st",v3:1,v2:1,kind:"img",photo:{src:"images/mix-team-hall.jpg",bp:"50% 60%"},thumbs:["shop-front","shop-jackets","shop-casual"],kick:"بداية عام جديد.. بأسلوب أروع",tags:["tiktok","whatsapp","facebook"],
cap:"ستوري 🔥\n🎉 تخفيضات تصل حتى 50%\n🏬 مركز FOX — إب"+SIG},
{fmt:"sq",v3:1,v2:1,kind:"vid",photo:{src:"images/mix-boy-casual.jpg",bp:"65% 45%"},thumbs:["shop-jackets2","shop-coats","shop-entry"],kick:"عام جديد.. ستايل جديد",tags:["facebook","tiktok","whatsapp"],
cap:"🎬 فيديو مربع بنفس فكرة الإعلان.\n\n✨ عام جديد.. ستايل جديد! 🔥 خصم يصل إلى 50% 🛍️"+SIG+"\n\n"+H}
];
POSTS.push(...S4);

/* منشورات أفقية إضافية مستوحاة من مرجع الإعلان المرفق وصور المحل */
const EXTRA_FOX=[
{fmt:"wd",kind:"img",tags:["facebook","tiktok","whatsapp"],kick:"بداية جديدة.. اختيارك أجمل",title:"أناقة تناسب كل يوم",pre:"تخفيضات تصل حتى",big:"50%",sub:"ملابس رجالية وشبابية وولادية في مكان واحد",foot:"loc",photo:{src:"images/shop-front.jpg",bs:"cover",bp:"50% 45%"},
cap:"✨ بداية جديدة.. واختيار أجمل من مركز FOX\n\n👔 رجالي | 😎 شبابي | 🧒 ولادي\n🔥 تخفيضات تصل حتى 50% على تشكيلة مختارة\n\n📍 "+STORE.loc+SIG+"\n\n#FOX #فوكس #تخفيضات #إب"},
{fmt:"wd",kind:"img",tags:["facebook","tiktok","whatsapp"],kick:"كل ما تبحث عنه في مكان واحد",title:"تشكيلة مميزة من أفضل الماركات",pre:"خصومات تصل حتى",big:"50%",sub:"جودة عالية وتنوع يلبي اختياراتك",foot:"loc",photo:{src:"images/shop-hall.jpg",bs:"cover",bp:"50% 50%"},
cap:"🏷️ تشكيلة مميزة من أفضل الماركات في مركز FOX\n\n👔 رجالي • 😎 شبابي • 🧒 ولادي\n💥 تخفيضات تصل حتى 50%\n\n📍 "+STORE.loc+SIG+"\n\n#FOX #أفضل_الماركات #إب"},
{fmt:"wd",kind:"img",tags:["facebook","tiktok","whatsapp"],kick:"تسوق براحتك.. واختر أسلوبك",title:"خيارات أكثر وأناقة أقرب",pre:"عرض بداية العام",big:"50%",sub:"تسوق من أقسام الرجالي والشبابي والولادي",foot:"loc",photo:{src:"images/shop-wide.jpg",bs:"cover",bp:"50% 50%"},
cap:"🛍️ خيارات متنوعة تناسب ذوقك\n\n👕 أقسام الرجالي والشبابي والولادي في مركز FOX\n🔥 عروض بداية العام وتخفيضات تصل حتى 50%\n\n📍 "+STORE.loc+SIG+"\n\n#FOX #تسوق_الآن #إب"},
{fmt:"wd",kind:"img",tags:["facebook","tiktok","whatsapp"],kick:"قريب منك في مدينة إب",title:"وجهتك لتسوق الملابس",sub:"مركز FOX للملابس الرجالي والشبابي والولادي",foot:"loc",photo:{src:"images/shop-casual.jpg",bs:"cover",bp:"50% 45%"},
cap:"📍 وجهتك لتسوق الملابس في مدينة إب\n\nمركز FOX للملابس الرجالي والشبابي والولادي\n✨ تشكيلة متنوعة وخيارات متعددة بانتظاركم\n\n"+STORE.loc+SIG+"\n\n#FOX #إب #شارع_العدين"}
];
POSTS.push(...EXTRA_FOX);
