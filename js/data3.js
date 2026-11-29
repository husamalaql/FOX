// سلسلة ٣: بنفس فكرة الإعلان السابق (شعار علوي + خصم كبير + شارات + شريط صور)
const P3=(src,bp)=>({src,bp});
const S3=[
{fmt:"sq",photo:P3("images/shop-wide.jpg","30% 20%"),thumbs:["shop-jackets","shop-coats","shop-front"],kick:"بداية عام جديد.. بأسلوب أروع",tags:["facebook","tiktok","whatsapp"],
cap:"🎉✨ بداية عام جديد.. بأسلوب أروع! ✨🎉\n\n🔥 تخفيضات تصل حتى 50% على تشكيلة مختارة!\n❄️ تشكيلة متنوعة من الملابس\n🏷️ تشكيلة مميزة من أفضل الماركات بجودة عالية وأناقة فاخرة 👑\n\n🛒 تسوق الآن من مركز FOX — رجالي • شبابي • ولادي"+SIG+"\n\n"+H},
{fmt:"sq",photo:P3("images/shop-hall.jpg","50% 10%"),thumbs:["shop-knit","shop-hall","shop-casual"],kick:"عرض FOX",badge:"معاطف وجاكيتات",tags:["facebook","whatsapp"],
cap:"🧥❄️ عرض FOX في FOX!\n\nمعاطف وجاكيتات وبلوزات شتوية فاخرة 🧣\n💥 خصم يصل إلى 50% بمناسبة بداية العام.\n\n⏰ الكمية محدودة.. سارع بالحجز!"+SIG+"\n\n"+H},
{fmt:"st",photo:P3("images/shop-wide.jpg","30% 30%"),thumbs:["shop-jackets2","shop-coats","shop-aisle"],kick:"بداية عام جديد.. بأسلوب أروع",tags:["tiktok","whatsapp","facebook"],
cap:"ستوري 🔥\n🎉 تخفيضات تصل حتى 50%\n❄️ تشكيلة متنوعة من الملابس\n👑 جودة عالية وأناقة فاخرة\n📍 إب – شارع العدين"+SIG},
{fmt:"st",kind:"vid",photo:P3("images/shop-jackets.jpg","50% 15%"),thumbs:["shop-front","shop-knit","shop-casual"],kick:"عام جديد.. ستايل جديد",tags:["tiktok","facebook"],
cap:"🎬 ريلز 9:16 بنفس فكرة الإعلان.\n\n✨ عام جديد.. ستايل جديد! 🔥 خصم يصل إلى 50% 🛍️"+SIG+"\n\n"+H}
].map(x=>({...x,v3:1,v2:1,kind:x.kind||"img",tags:x.tags}));
POSTS.push(...S3);
