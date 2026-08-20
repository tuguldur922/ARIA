// ================= ARIA site scripts =================

const PRODUCTS = [
  // ---- Clothes (Men) ----
  { id: "shirt",    name: "Aria Оксфорд Цамц",   category: "Clothes", price: 58,  img: "https://images.pexels.com/photos/2024901/pexels-photo-2024901.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "shoes",    name: "Aria Пүүз",  category: "Clothes", price: 120, img: "https://images.pexels.com/photos/11946032/pexels-photo-11946032.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "jacket",   name: "Aria Жинс Куртка",    category: "Clothes", price: 165, img: "https://images.pexels.com/photos/30395493/pexels-photo-30395493.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "hoodie",   name: "Aria Худи",          category: "Clothes", price: 82,  img: "https://images.pexels.com/photos/31700390/pexels-photo-31700390.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "jeans",    name: "Aria Шулуун Жинс",  category: "Clothes", price: 74,  img: "https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "tee",      name: "Aria Хэвлэлттэй Футболк",     category: "Clothes", price: 40,  img: "https://images.pexels.com/photos/3290886/pexels-photo-3290886.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "polo",     name: "Aria Поло Цамц",      category: "Clothes", price: 62,  img: "https://images.pexels.com/photos/9292762/pexels-photo-9292762.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },

  // ---- Jewelry ----
  { id: "necklace", name: "Aria Одон Зүүлт",   category: "Jewelry", price: 46,  img: "https://images.pexels.com/photos/13325931/pexels-photo-13325931.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "ring",     name: "Aria Тамга Бөгж",     category: "Jewelry", price: 38,  img: "https://images.pexels.com/photos/5264565/pexels-photo-5264565.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "bracelet", name: "Aria Гинжин Бугуйвч",  category: "Jewelry", price: 42,  img: "https://images.pexels.com/photos/20858959/pexels-photo-20858959.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "earrings", name: "Aria Унжсан Ээмэг",   category: "Jewelry", price: 34,  img: "https://images.pexels.com/photos/9509032/pexels-photo-9509032.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "watch",    name: "Aria Ган Цаг",     category: "Jewelry", price: 145, img: "https://images.pexels.com/photos/16739804/pexels-photo-16739804.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "chain",    name: "Aria Алтан Гинж",      category: "Jewelry", price: 68,  img: "https://images.pexels.com/photos/6604737/pexels-photo-6604737.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "hoops",    name: "Aria Дугуй Ээмэг",   category: "Jewelry", price: 40,  img: "https://images.pexels.com/photos/12144990/pexels-photo-12144990.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },

  // ---- Best Sales ----
  { id: "cap",      name: "Aria Малгай",             category: "Best Sales", price: 34, originalPrice: 46, img: "https://images.pexels.com/photos/4634191/pexels-photo-4634191.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "bag",      name: "Aria Мөрөвч Цүнх",   category: "Best Sales", price: 95, originalPrice: 130, img: "https://images.pexels.com/photos/2433862/pexels-photo-2433862.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "belt",     name: "Aria Арьсан Бүс",    category: "Best Sales", price: 36, originalPrice: 48, img: "https://images.pexels.com/photos/3023670/pexels-photo-3023670.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "sunglasses", name: "Aria Нарны Шил",    category: "Best Sales", price: 52, originalPrice: 70, img: "https://images.pexels.com/photos/8562440/pexels-photo-8562440.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "backpack", name: "Aria Ар Цүнх",        category: "Best Sales", price: 88, originalPrice: 115, img: "https://images.pexels.com/photos/1314058/pexels-photo-1314058.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "wallet",   name: "Aria Картын Түрийвч",     category: "Best Sales", price: 28, originalPrice: 39, img: "https://images.pexels.com/photos/4452504/pexels-photo-4452504.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "tote",     name: "Aria Гар Цүнх",        category: "Best Sales", price: 64, originalPrice: 84, img: "https://images.pexels.com/photos/9603489/pexels-photo-9603489.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },

  // ---- Trending Clothes ----
  { id: "coat",     name: "Aria Ноосон Пальто",       category: "Trending Clothes", price: 210, img: "https://images.pexels.com/photos/7760027/pexels-photo-7760027.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "trench",   name: "Aria Тренч Пальто",     category: "Trending Clothes", price: 188, img: "https://images.pexels.com/photos/9968534/pexels-photo-9968534.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "blazer",   name: "Aria Блайзер",          category: "Trending Clothes", price: 155, img: "https://images.pexels.com/photos/15345385/pexels-photo-15345385.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "pants",    name: "Aria Карго Өмд",     category: "Trending Clothes", price: 76,  img: "https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "puffer",   name: "Aria Пуфер Куртка",   category: "Trending Clothes", price: 195, img: "https://images.pexels.com/photos/14347552/pexels-photo-14347552.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "skirt",    name: "Aria Хийцтэй Банзал",   category: "Trending Clothes", price: 64,  img: "https://images.pexels.com/photos/4120181/pexels-photo-4120181.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "bomber",   name: "Aria Бомбер Куртка",   category: "Trending Clothes", price: 148, img: "https://images.pexels.com/photos/207081/pexels-photo-207081.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },

  // ---- Women ----
  { id: "dress",     name: "Aria Даашинз",          category: "Women", price: 98,  img: "https://images.pexels.com/photos/13364867/pexels-photo-13364867.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "w-shoes",   name: "Aria Өсгийтэй Гутал",    category: "Women", price: 110, img: "https://images.pexels.com/photos/26965814/pexels-photo-26965814.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "w-jacket",  name: "Aria Эмэгтэй Куртка",   category: "Women", price: 172, img: "https://images.pexels.com/photos/15161529/pexels-photo-15161529.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "w-hoodie",  name: "Aria Эмэгтэй Худи",   category: "Women", price: 80,  img: "https://images.pexels.com/photos/17355465/pexels-photo-17355465.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "w-skirt",   name: "Aria Эмэгтэй Банзал",    category: "Women", price: 66,  img: "https://images.pexels.com/photos/19932178/pexels-photo-19932178.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "blouse",    name: "Aria Блуз",         category: "Women", price: 58,  img: "https://images.pexels.com/photos/4120181/pexels-photo-4120181.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "cardigan",  name: "Aria Кардиган",       category: "Women", price: 72,  img: "https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "jumpsuit",  name: "Aria Оноолт Хувцас",       category: "Women", price: 118, img: "https://images.pexels.com/photos/17143494/pexels-photo-17143494.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "ankle-boots", name: "Aria Богино Гутал",  category: "Women", price: 132, img: "https://images.pexels.com/photos/5786404/pexels-photo-5786404.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },

  // ---- New drop (verified photos) ----
  { id: "studio-sneakers", name: "Aria Студи Пүүз", category: "Clothes", price: 98, img: "https://images.pexels.com/photos/27008322/pexels-photo-27008322.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "sweatpants",      name: "Aria Спорт Өмд",      category: "Clothes", price: 68, img: "https://images.pexels.com/photos/31961165/pexels-photo-31961165.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "gold-necklace",   name: "Aria Алтан Зүүлт",   category: "Jewelry", price: 54, img: "https://images.pexels.com/photos/10581731/pexels-photo-10581731.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "gold-chain-set",  name: "Aria Алтан Гинжин Иж Бүрдэл",  category: "Jewelry", price: 46, img: "https://images.pexels.com/photos/28900494/pexels-photo-28900494.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "shoulder-bag",    name: "Aria Мөрний Цүнх",    category: "Best Sales", price: 112, originalPrice: 145, img: "https://images.pexels.com/photos/6650009/pexels-photo-6650009.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "red-sneakers",    name: "Aria Пүүз II", category: "Trending Clothes", price: 104, img: "https://images.pexels.com/photos/18212364/pexels-photo-18212364.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "classic-tee",     name: "Aria Сонгодог Футболк",     category: "Clothes", price: 38, img: "https://images.pexels.com/photos/2773977/pexels-photo-2773977.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "silk-tie",        name: "Aria Торгон Зангиа",        category: "Best Sales", price: 42, img: "https://images.pexels.com/photos/935969/pexels-photo-935969.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "leggings",        name: "Aria Легинс",        category: "Women", price: 44, img: "https://images.pexels.com/photos/31679369/pexels-photo-31679369.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "hoop-earrings-2", name: "Aria Дугуй Ээмэг",   category: "Jewelry", price: 36, img: "https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "vintage-denim",   name: "Aria Хуучирсан Жинс Куртка", category: "Women", price: 138, img: "https://images.pexels.com/photos/19738592/pexels-photo-19738592.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "puffer-jacket",   name: "Aria Пуфер Куртка",   category: "Trending Clothes", price: 158, img: "https://images.pexels.com/photos/10012896/pexels-photo-10012896.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-noir",  name: "Aria Нуар Үнэртэн", category: "Fragrance", price: 78, img: "https://images.pexels.com/photos/8796322/pexels-photo-8796322.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-dusk",  name: "Aria Дуск Үнэртэн", category: "Fragrance", price: 78, img: "https://images.pexels.com/photos/8166613/pexels-photo-8166613.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-ember", name: "Aria Эмбэр Үнэртэн", category: "Fragrance", price: 82, img: "https://images.pexels.com/photos/31847827/pexels-photo-31847827.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop" },
  { id: "fragrance-amber", name: "Aria Амбер Уд Үнэртэн", category: "Fragrance", price: 88, img: "https://images.pexels.com/photos/15096784/pexels-photo-15096784.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-rouge", name: "Aria Руж Үнэртэн", category: "Fragrance", price: 80, img: "https://images.pexels.com/photos/4735908/pexels-photo-4735908.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-homme", name: "Aria Эрэгтэй Одеколон", category: "Fragrance", price: 74, img: "https://images.pexels.com/photos/2814832/pexels-photo-2814832.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
  { id: "fragrance-blanc", name: "Aria Бланк Үнэртэн", category: "Fragrance", price: 76, img: "https://images.pexels.com/photos/8450248/pexels-photo-8450248.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop", isNew: true },
];

const CATEGORY_BLURBS = {
  mn: {
    "Clothes": "Цэвэрхэн шугам, орчин үеийн шинжтэй өдөр тутмын үндсэн хувцас.",
    "Jewelry": "Аливаа Aria дүр төрхтэй хослуулж болох нарийн чимэглэлүүд.",
    "Best Sales": "Уншигчдын дуртай, одоо хязгаарлагдмал хугацаанд хямд үнэтэй.",
    "Trending Clothes": "Энэ улирлын хамгийн эрэлттэй загварууд.",
    "Women": "Aria-гийн эмэгтэй цуглуулга - бодолтой, итгэлтэй, орчин үеийн.",
    "Fragrance": "Aria-гийн гарын үсэг бүхий үнэртэн цуглуулга.",
    "_default": "Орчин үеийн Aria-гийн үндсэн загвар."
  },
  en: {
    "Clothes": "Everyday essentials with clean lines and a modern edge.",
    "Jewelry": "Fine finishing pieces that pair with any Aria look.",
    "Best Sales": "Reader favorites, now at a limited-time price.",
    "Trending Clothes": "This season's most-wanted silhouettes.",
    "Women": "The Aria women's collection - considered, confident, current.",
    "Fragrance": "Aria's signature fragrance collection.",
    "_default": "A modern Aria staple."
  },
  es: {
    "Clothes": "Básicos del día a día con líneas limpias y un toque moderno.",
    "Jewelry": "Piezas de acabado fino que combinan con cualquier look Aria.",
    "Best Sales": "Favoritos de siempre, ahora a un precio por tiempo limitado.",
    "Trending Clothes": "Las siluetas más buscadas de la temporada.",
    "Women": "La colección de mujer de Aria - con criterio, confianza y actualidad.",
    "Fragrance": "La colección de fragancias firmadas por Aria.",
    "_default": "Un básico moderno de Aria."
  },
  fr: {
    "Clothes": "Les essentiels du quotidien aux lignes épurées et modernes.",
    "Jewelry": "Des pièces raffinées qui s'associent à tous les looks Aria.",
    "Best Sales": "Les favoris de nos clients, à prix réduit pour une durée limitée.",
    "Trending Clothes": "Les silhouettes les plus recherchées de la saison.",
    "Women": "La collection femme Aria - réfléchie, confiante, actuelle.",
    "Fragrance": "La collection de parfums signature Aria.",
    "_default": "Un incontournable moderne d'Aria."
  },
  ja: {
    "Clothes": "クリーンなラインとモダンな雰囲気の定番アイテム。",
    "Jewelry": "どんなAriaのスタイルにも合わせられる上質なアクセサリー。",
    "Best Sales": "人気アイテムを期間限定価格でご提供。",
    "Trending Clothes": "今季最も注目のシルエット。",
    "Women": "Ariaのレディースコレクション - 洗練され、自信に満ちた、今の気分。",
    "Fragrance": "Aria シグネチャー フレグランス コレクション。",
    "_default": "モダンなAriaの定番アイテム。"
  }
};
function categoryBlurb(cat) {
  const lang = getLang();
  const dict = CATEGORY_BLURBS[lang] || CATEGORY_BLURBS.mn;
  return dict[cat] || dict._default;
}

// ================= ARIA — i18n (EN / MN / ES / FR / JA) =================
const PRODUCT_NAME_I18N = {
  "shirt": { en:"Oxford Shirt", es:"Camisa Oxford", fr:"Chemise Oxford", ja:"オックスフォードシャツ" },
  "shoes": { en:"Sneakers", es:"Zapatillas", fr:"Baskets", ja:"スニーカー" },
  "jacket": { en:"Denim Jacket", es:"Chaqueta Vaquera", fr:"Veste en Jean", ja:"デニムジャケット" },
  "hoodie": { en:"Hoodie", es:"Sudadera con Capucha", fr:"Sweat à Capuche", ja:"パーカー" },
  "jeans": { en:"Straight Jeans", es:"Vaqueros Rectos", fr:"Jean Droit", ja:"ストレートジーンズ" },
  "tee": { en:"Graphic Tee", es:"Camiseta Estampada", fr:"T-shirt Imprimé", ja:"グラフィックTシャツ" },
  "polo": { en:"Polo Shirt", es:"Polo", fr:"Polo", ja:"ポロシャツ" },
  "necklace": { en:"Star Pendant", es:"Colgante de Estrella", fr:"Pendentif Étoile", ja:"スターペンダント" },
  "ring": { en:"Signet Ring", es:"Anillo de Sello", fr:"Bague Chevalière", ja:"シグネットリング" },
  "bracelet": { en:"Chain Bracelet", es:"Pulsera de Cadena", fr:"Bracelet Chaîne", ja:"チェーンブレスレット" },
  "earrings": { en:"Drop Earrings", es:"Pendientes Colgantes", fr:"Boucles d'Oreilles Pendantes", ja:"ドロップピアス" },
  "watch": { en:"Steel Watch", es:"Reloj de Acero", fr:"Montre en Acier", ja:"スチールウォッチ" },
  "chain": { en:"Gold Chain", es:"Cadena de Oro", fr:"Chaîne en Or", ja:"ゴールドチェーン" },
  "hoops": { en:"Hoop Earrings", es:"Aros", fr:"Créoles", ja:"フープピアス" },
  "cap": { en:"Cap", es:"Gorra", fr:"Casquette", ja:"キャップ" },
  "bag": { en:"Crossbody Bag", es:"Bolso Cruzado", fr:"Sac Bandoulière", ja:"ショルダーバッグ" },
  "belt": { en:"Leather Belt", es:"Cinturón de Cuero", fr:"Ceinture en Cuir", ja:"レザーベルト" },
  "sunglasses": { en:"Sunglasses", es:"Gafas de Sol", fr:"Lunettes de Soleil", ja:"サングラス" },
  "backpack": { en:"Backpack", es:"Mochila", fr:"Sac à Dos", ja:"バックパック" },
  "wallet": { en:"Card Wallet", es:"Cartera de Tarjetas", fr:"Porte-cartes", ja:"カードウォレット" },
  "tote": { en:"Tote Bag", es:"Bolso Tote", fr:"Sac Cabas", ja:"トートバッグ" },
  "coat": { en:"Wool Coat", es:"Abrigo de Lana", fr:"Manteau en Laine", ja:"ウールコート" },
  "trench": { en:"Trench Coat", es:"Gabardina", fr:"Trench-coat", ja:"トレンチコート" },
  "blazer": { en:"Blazer", es:"Blazer", fr:"Blazer", ja:"ブレザー" },
  "pants": { en:"Cargo Pants", es:"Pantalón Cargo", fr:"Pantalon Cargo", ja:"カーゴパンツ" },
  "puffer": { en:"Puffer Jacket", es:"Chaqueta Acolchada", fr:"Doudoune", ja:"ダウンジャケット" },
  "skirt": { en:"Structured Skirt", es:"Falda Estructurada", fr:"Jupe Structurée", ja:"タイトスカート" },
  "bomber": { en:"Bomber Jacket", es:"Cazadora Bomber", fr:"Blouson Bomber", ja:"ボンバージャケット" },
  "dress": { en:"Dress", es:"Vestido", fr:"Robe", ja:"ワンピース" },
  "w-shoes": { en:"Heeled Shoes", es:"Zapatos de Tacón", fr:"Chaussures à Talons", ja:"ヒールシューズ" },
  "w-jacket": { en:"Women's Jacket", es:"Chaqueta de Mujer", fr:"Veste Femme", ja:"レディースジャケット" },
  "w-hoodie": { en:"Women's Hoodie", es:"Sudadera de Mujer", fr:"Sweat Femme", ja:"レディースパーカー" },
  "w-skirt": { en:"Women's Skirt", es:"Falda de Mujer", fr:"Jupe Femme", ja:"レディーススカート" },
  "blouse": { en:"Blouse", es:"Blusa", fr:"Chemisier", ja:"ブラウス" },
  "cardigan": { en:"Cardigan", es:"Cárdigan", fr:"Cardigan", ja:"カーディガン" },
  "jumpsuit": { en:"Jumpsuit", es:"Mono", fr:"Combinaison", ja:"ジャンプスーツ" },
  "ankle-boots": { en:"Ankle Boots", es:"Botines", fr:"Bottines", ja:"アンクルブーツ" },
  "studio-sneakers": { en:"Studio Sneakers", es:"Zapatillas Studio", fr:"Baskets Studio", ja:"スタジオスニーカー" },
  "sweatpants": { en:"Sweatpants", es:"Pantalón de Chándal", fr:"Jogging", ja:"スウェットパンツ" },
  "gold-necklace": { en:"Gold Necklace", es:"Collar de Oro", fr:"Collier en Or", ja:"ゴールドネックレス" },
  "gold-chain-set": { en:"Gold Chain Set", es:"Set de Cadenas de Oro", fr:"Ensemble Chaînes en Or", ja:"ゴールドチェーンセット" },
  "shoulder-bag": { en:"Shoulder Bag", es:"Bolso de Hombro", fr:"Sac à Épaule", ja:"ショルダーバッグ" },
  "red-sneakers": { en:"Sneakers II", es:"Zapatillas II", fr:"Baskets II", ja:"スニーカーII" },
  "classic-tee": { en:"Classic Tee", es:"Camiseta Clásica", fr:"T-shirt Classique", ja:"クラシックTシャツ" },
  "silk-tie": { en:"Silk Tie", es:"Corbata de Seda", fr:"Cravate en Soie", ja:"シルクネクタイ" },
  "leggings": { en:"Leggings", es:"Mallas", fr:"Leggings", ja:"レギンス" },
  "hoop-earrings-2": { en:"Hoop Earrings", es:"Aros", fr:"Créoles", ja:"フープピアス" },
  "vintage-denim": { en:"Vintage Denim Jacket", es:"Chaqueta Vaquera Vintage", fr:"Veste en Jean Vintage", ja:"ヴィンテージデニムジャケット" },
  "puffer-jacket": { en:"Puffer Jacket", es:"Chaqueta Acolchada", fr:"Doudoune", ja:"ダウンジャケット" },
  "fragrance-noir": { en:"Noir Eau de Parfum", es:"Eau de Parfum Noir", fr:"Eau de Parfum Noir", ja:"ノワール オードパルファム" },
  "fragrance-dusk": { en:"Dusk Eau de Parfum", es:"Eau de Parfum Dusk", fr:"Eau de Parfum Dusk", ja:"ダスク オードパルファム" },
  "fragrance-ember": { en:"Ember Eau de Parfum", es:"Eau de Parfum Ember", fr:"Eau de Parfum Ember", ja:"エンバー オードパルファム" },
  "fragrance-amber": { en:"Amber Oud Eau de Parfum", es:"Eau de Parfum Amber Oud", fr:"Eau de Parfum Amber Oud", ja:"アンバーウード オードパルファム" },
  "fragrance-rouge": { en:"Rouge Eau de Parfum", es:"Eau de Parfum Rouge", fr:"Eau de Parfum Rouge", ja:"ルージュ オードパルファム" },
  "fragrance-homme": { en:"Homme Eau de Cologne", es:"Eau de Cologne Homme", fr:"Eau de Cologne Homme", ja:"オム オーデコロン" },
  "fragrance-blanc": { en:"Blanc Eau de Parfum", es:"Eau de Parfum Blanc", fr:"Eau de Parfum Blanc", ja:"ブラン オードパルファム" }
};

function translateProductName(p) {
  const lang = getLang();
  if (lang === 'mn') return p.name;
  const t = PRODUCT_NAME_I18N[p.id];
  if (t && t[lang]) return 'Aria ' + t[lang];
  return p.name;
}

const CATEGORY_LABELS = {
  mn: { "Clothes":"Хувцас", "Jewelry":"Үнэт эдлэл", "Best Sales":"Шилдэг борлуулалт", "Trending Clothes":"Загварын хувцас", "Women":"Эмэгтэй", "Fragrance":"Үнэртэн" },
  en: { "Clothes":"Clothes", "Jewelry":"Jewelry", "Best Sales":"Best Sales", "Trending Clothes":"Trending", "Women":"Women", "Fragrance":"Fragrance" },
  es: { "Clothes":"Ropa", "Jewelry":"Joyería", "Best Sales":"Más Vendidos", "Trending Clothes":"Tendencias", "Women":"Mujer", "Fragrance":"Perfumería" },
  fr: { "Clothes":"Vêtements", "Jewelry":"Bijoux", "Best Sales":"Meilleures Ventes", "Trending Clothes":"Tendances", "Women":"Femme", "Fragrance":"Parfumerie" },
  ja: { "Clothes":"服", "Jewelry":"ジュエリー", "Best Sales":"ベストセラー", "Trending Clothes":"トレンド", "Women":"レディース", "Fragrance":"フレグランス" }
};

function categoryLabel(cat) {
  const lang = getLang();
  return (CATEGORY_LABELS[lang] && CATEGORY_LABELS[lang][cat]) || CATEGORY_LABELS.mn[cat] || cat;
}

const UI_STRINGS = {
  mn: {
    nav_about:"Бидний тухай", nav_men:"Эрэгтэй", nav_women:"Эмэгтэй", nav_sale:"Хямдрал",
    nav_signin:"Нэвтрэх", nav_cart:"Сагс", nav_search:"Хайх",
    footer_resources:"Нөөц", footer_help:"Тусламж & Дэмжлэг", footer_privacy_col:"Нууцлал", footer_terms_col:"Нөхцөл",
    footer_find_store:"Дэлгүүр хайх", footer_become_member:"Гишүүн болох", footer_get_help:"Тусламж авах", footer_footwear:"Гутал",
    footer_order_status:"Захиалгын төлөв", footer_shipping:"Хүргэлт", footer_returns:"Буцаалт", footer_contact:"Холбоо барих",
    footer_privacy_policy:"Нууцлалын бодлого", footer_feedback:"Санал хүсэлт", footer_payment:"Төлбөрийн сонголт",
    footer_official_store:"Албан ёсны дэлгүүр", footer_terms_of_use:"Ашиглалтын нөхцөл",
    newsletter_text:"Aria-гийн мэдээллийг цаг тухайд нь авахын тулд бүртгүүлнэ үү",
    newsletter_email_placeholder:"Таны имэйл", country_us:"Америк", country_ca:"Канад", country_uk:"Их Британи", country_other:"Бусад",
    newsletter_button:"Одоо бүртгүүлэх", newsletter_success:"Бүртгэл амжилттай боллоо!",
    copyright_text:"© 2026 ARIA. Бүх эрх хуулиар хамгаалагдсан.",
    hero_sub:"Шинэ улирал. Ижил эрч хүч.", hero_shop_now:"Одоо худалдаж авах",
    flip_title:"Шинэ цуглуулга — Эргүүлж үзэх", recently_viewed_title:"Саяхан үзсэн",
    cat_clothes:"Хувцас", cat_jewelry:"Үнэт эдлэл", cat_bestsales:"Шилдэг борлуулалт", cat_trending:"Загварын хувцас",
    cat_fragrance:"Үнэртэн", shoplook_title:"Дүр төрхийг худалдаж ав", shop_label:"Дэлгүүр",
    intro_tag:"2026 ОНЫ ЦУГЛУУЛГА", intro_skip:"Алгасахын тулд дарна уу",
    new_arrivals:"Шинэ ирц", trending_now:"Одоо түгээмэл", sale_banner_sub:"50% хүртэл хямдрал",
    on_sale_now:"Одоо хямдарч буй", all_footwear:"Бүх гутал",
    cart_title:"Таны сагс", checkout_title:"Төлбөр тооцоо", search_placeholder:"Бүтээгдэхүүн хайх...",
    profile_create_title:"Профайл үүсгэх",
    profile_create_sub:"Нэр, имэйлээ оруулаад профайлаа энэ төхөөрөмж дээр хадгал. Дараа нь профайл хуудаснаасаа зураг болон нэрээ өөрчлөх боломжтой.",
    name_placeholder:"Нэр", email_placeholder:"Имэйл", my_profile_title:"Миний профайл",
    change_photo:"Зураг солих", save_btn:"Хадгалах", logout_btn:"Гарах",
    about_title:"Aria-гийн тухай",
    about_text:"Aria бол цэвэрхэн шугам, тайван итгэлтэй байдал, удаан эдэлгээтэй бүтээгдэхүүн дээр суурилсан хувцасны брэнд юм. Энэ бол түр зуурын текст — брэндийн жинхэнэ түүхээ бичихдээ юу хэлэхээ тодорхойлсны дараа энд бичээрэй.",
    loading_text:"Ачааллаж байна…",
    find_store_p:"Жинхэнэ дэлгүүрийн хаягуудаа авмагц энд жагсаана уу — газрын зурагтай хамт байвал бүр сайн.",
    become_member_p:"Гишүүнчлэл эсвэл үнэнч харилцагчийн хөтөлбөрөө энд тайлбарла: давуу тал, хэрхэн нэгдэх, оноо хэрхэн ажилладаг.",
    get_help_p:"Тусламжийн төв хуудас — түгээмэл асуултууд руу холбох эсвэл холбогдох маягт нэмнэ үү.",
    order_status_p:"Хэрэглэгчид энд захиалгаа хайх боломжтой. Үүнийг бодитоор ажиллуулахын тулд жинхэнэ захиалгын мэдээллийн сантай холбогдсон backend хэрэгтэй.",
    shipping_p:"Хүргэлтийн үнэ, хугацаа болон тээвэрлэгч компаниудаа энд тайлбарлана уу.",
    returns_p:"Буцаалтын бодлого болон хэрэглэгч хэрхэн буцаалт эхлүүлэхийг тайлбарлана уу.",
    contact_p:"Жинхэнэ тусламжийн имэйл, утасны дугаар эсвэл холбогдох маягтаа энд нэмнэ үү.",
    privacy_policy_p:"Таны жинхэнэ нууцлалын бодлогын текст энд байрлана — ямар мэдээлэл цуглуулж, хэрхэн ашигладаг талаар. Нээхээсээ өмнө хууль зүйн зөвлөгөө авахыг санал болгож байна.",
    feedback_p:"Хэрэглэгчид бодлоо илэрхийлэх богино маягт энд нэмнэүү.",
    payment_p:"Та хүлээн авах төлбөрийн хэлбэрүүдийг жагсаана уу (карт, PayPal, Apple Pay гэх мэт).",
    official_store_p:"Албан ёсны дэлгүүрийн байршил болон баталгаажуулах мэдээллээ энд оруулна уу.",
    terms_p:"Таны сайтын үйлчилгээний нөхцөл энд байрлана — нээхээсээ өмнө загвар эсвэл хууль зүйн шалгалт хийлгэх нь зүйтэй.",
    cart_empty:"Таны сагс хоосон байна.", continue_shopping:"Худалдан авалт үргэлжлүүлэх",
    remove_btn:"Хасах", total_label:"Нийт", checkout_btn:"Төлбөр рүү үргэлжлүүлэх",
    full_name_placeholder:"Бүтэн нэр", shipping_address_placeholder:"Хүргэлтийн хаяг",
    place_order_btn:"Захиалга өгөх", checkout_note:"Энэ бол туршилтын төлбөр тооцоо — бодит төлбөр хийгдэхгүй. Жинхэнэ дэлгүүр үүнийг төлбөрийн үйлчилгээ болон backend-тэй холбоно.",
    order_confirmed_title:"Баярлалаа!", order_confirmed_text:"Таны захиалга баталгаажлаа.", back_to_shop:"Дэлгүүр рүү буцах",
    no_products_found:"Бүтээгдэхүүн олдсонгүй.", one_size:"Ганц хэмжээ", select_size:"Хэмжээ сонгох",
    add_to_cart_btn:"Сагсанд нэмэх", added_to_cart:"сагсанд нэмэгдлээ",
    product_not_found_title:"Бараа олдсонгүй", product_not_found_text:"Тухайн бараа дууссан эсвэл байршил өөрчлөгдсөн байж болно.",
    profile_updated_toast:"Профайл шинэчлэгдлээ",
    nav_wishlist:"Хадгалсан", wishlist_title:"Хадгалсан бараа", wishlist_empty:"Таны хадгалсан жагсаалт хоосон байна.", added_to_wishlist:"хадгалагдлаа", removed_from_wishlist:"хадгалснаас хасагдлаа", size_guide_link:"Хэмжээний заавар", size_guide_title:"Хэмжээний заавар", size_guide_close:"Хаах", promo_code_placeholder:"Хямдралын код", apply_promo_btn:"Ашиглах", promo_applied:"Хямдралын код амжилттай ашиглагдлаа", promo_invalid:"Хүчингүй код", discount_label:"Хямдрал", badge_new:"Шинэ", badge_sale:"Хямдрал", quick_view_btn:"Хурдан харах", view_item_btn:"Бараа үзэх", close_quickview_label:"Хурдан харахыг хаах", sg_size_col:"Хэмжээ", sg_chest_col:"Цээж (см)", sg_waist_col:"Бүсэлхий (см)", sg_hip_col:"Ташаа (см)", product_desc_suffix:"Өндөр чанарын материалаар хийгдэж, Aria-гийн онцлог хийцээр гүйцээгдсэн энэ бүтээгдэхүүн танд зориулагдав.", marquee_text:"$75-с ДЭЭШ ЗАХИАЛГАД ҮНЭГҮЙ ХҮРГЭЛТ &nbsp;&#10022;&nbsp; ШИНЭ ЦУГЛУУЛГА ИРЛЭЭ &nbsp;&#10022;&nbsp; ЭРТ НЭВТРЭХИЙН ТУЛД ARIA-Д НЭГДЭЭРЭЙ &nbsp;&#10022;&nbsp; "
  },
  en: {
    nav_about:"About", nav_men:"Men", nav_women:"Women", nav_sale:"Sale",
    nav_signin:"Sign in", nav_cart:"Cart", nav_search:"Search",
    footer_resources:"Resources", footer_help:"Help & Support", footer_privacy_col:"Privacy", footer_terms_col:"Terms",
    footer_find_store:"Find a Store", footer_become_member:"Become a Member", footer_get_help:"Get Help", footer_footwear:"Footwear",
    footer_order_status:"Order Status", footer_shipping:"Shipping & Delivery", footer_returns:"Returns", footer_contact:"Contact Us",
    footer_privacy_policy:"Privacy Policy", footer_feedback:"Feedback", footer_payment:"Payment Options",
    footer_official_store:"Official Store", footer_terms_of_use:"Terms of Use",
    newsletter_text:"Sign up to hear updates from Aria",
    newsletter_email_placeholder:"Your email", country_us:"United States", country_ca:"Canada", country_uk:"United Kingdom", country_other:"Other",
    newsletter_button:"Sign up now", newsletter_success:"You're signed up!",
    copyright_text:"© 2026 ARIA. All rights reserved.",
    hero_sub:"New season. Same energy.", hero_shop_now:"Shop now",
    flip_title:"New Drop — Flip To Reveal", recently_viewed_title:"Recently Viewed",
    cat_clothes:"Clothes", cat_jewelry:"Jewelry", cat_bestsales:"Best Sales", cat_trending:"Trending Clothes",
    cat_fragrance:"Fragrance", shoplook_title:"Shop The Look", shop_label:"Shop",
    intro_tag:"2026 COLLECTION", intro_skip:"Click to skip",
    new_arrivals:"New Arrivals", trending_now:"Trending Now", sale_banner_sub:"Up to 50% off",
    on_sale_now:"On Sale Now", all_footwear:"All Footwear",
    cart_title:"Your Cart", checkout_title:"Checkout", search_placeholder:"Search products...",
    profile_create_title:"Create Profile",
    profile_create_sub:"Enter your name and email to save a profile on this device. You can change your name and photo from your profile page afterward.",
    name_placeholder:"Name", email_placeholder:"Email", my_profile_title:"My Profile",
    change_photo:"Change photo", save_btn:"Save", logout_btn:"Log out",
    about_title:"About Aria",
    about_text:"Aria is a clothing brand built around clean lines, quiet confidence, and pieces that last. This is placeholder text — write your real brand story here once you know what you want it to say.",
    loading_text:"Loading…",
    find_store_p:"Once you have real store addresses, list them here — ideally with an embedded map.",
    become_member_p:"Explain your membership or loyalty program here: perks, how to join, how points work.",
    get_help_p:"A help center hub — link out to FAQs or add a contact form here.",
    order_status_p:"Customers would look up an order here. Making this actually work requires a backend connected to a real order database.",
    shipping_p:"Explain your shipping costs, delivery times, and carriers here.",
    returns_p:"Explain your return policy and how a customer starts a return.",
    contact_p:"Add your real support email, phone number, or a contact form here.",
    privacy_policy_p:"Your real privacy policy text goes here — what data you collect and how it's used. Consider a policy generator or legal review before launch.",
    feedback_p:"Add a short feedback form here so customers can tell you what they think.",
    payment_p:"List the payment methods you'll accept (cards, PayPal, Apple Pay, etc.).",
    official_store_p:"Confirm your official store locations and authenticity info here.",
    terms_p:"Your site's terms and conditions go here — also worth a template or legal review before launch.",
    cart_empty:"Your cart is empty.", continue_shopping:"Continue shopping",
    remove_btn:"Remove", total_label:"Total", checkout_btn:"Proceed to Checkout",
    full_name_placeholder:"Full name", shipping_address_placeholder:"Shipping address",
    place_order_btn:"Place order", checkout_note:"This is a demo checkout — no real payment is processed. A live store would connect this to a payment provider and backend.",
    order_confirmed_title:"Thank you!", order_confirmed_text:"Your order has been placed.", back_to_shop:"Back to shop",
    no_products_found:"No products found.", one_size:"One size", select_size:"Select size",
    add_to_cart_btn:"Add to cart", added_to_cart:"added to your cart",
    product_not_found_title:"Item not found", product_not_found_text:"This item may be sold out or its location may have changed.",
    profile_updated_toast:"Profile updated",
    nav_wishlist:"Wishlist", wishlist_title:"Your Wishlist", wishlist_empty:"Your wishlist is empty.", added_to_wishlist:"saved to your wishlist", removed_from_wishlist:"removed from your wishlist", size_guide_link:"Size guide", size_guide_title:"Size Guide", size_guide_close:"Close", promo_code_placeholder:"Promo code", apply_promo_btn:"Apply", promo_applied:"Promo code applied", promo_invalid:"Invalid code", discount_label:"Discount", badge_new:"New", badge_sale:"Sale", quick_view_btn:"Quick View", view_item_btn:"View item", close_quickview_label:"Close quick view", sg_size_col:"Size", sg_chest_col:"Chest (cm)", sg_waist_col:"Waist (cm)", sg_hip_col:"Hip (cm)", product_desc_suffix:"Cut from premium materials and finished with Aria's signature detailing, this piece is made to move with you.", marquee_text:"FREE SHIPPING ON ORDERS OVER $75 &nbsp;&#10022;&nbsp; NEW COLLECTION IS HERE &nbsp;&#10022;&nbsp; JOIN ARIA FOR EARLY ACCESS &nbsp;&#10022;&nbsp; "
  },
  es: {
    nav_about:"Nosotros", nav_men:"Hombre", nav_women:"Mujer", nav_sale:"Rebajas",
    nav_signin:"Iniciar sesión", nav_cart:"Carrito", nav_search:"Buscar",
    footer_resources:"Recursos", footer_help:"Ayuda y Soporte", footer_privacy_col:"Privacidad", footer_terms_col:"Términos",
    footer_find_store:"Encontrar Tienda", footer_become_member:"Hazte Miembro", footer_get_help:"Obtener Ayuda", footer_footwear:"Calzado",
    footer_order_status:"Estado del Pedido", footer_shipping:"Envío y Entrega", footer_returns:"Devoluciones", footer_contact:"Contáctanos",
    footer_privacy_policy:"Política de Privacidad", footer_feedback:"Comentarios", footer_payment:"Opciones de Pago",
    footer_official_store:"Tienda Oficial", footer_terms_of_use:"Términos de Uso",
    newsletter_text:"Suscríbete para recibir novedades de Aria",
    newsletter_email_placeholder:"Tu correo electrónico", country_us:"Estados Unidos", country_ca:"Canadá", country_uk:"Reino Unido", country_other:"Otro",
    newsletter_button:"Suscribirse", newsletter_success:"¡Te has suscrito!",
    copyright_text:"© 2026 ARIA. Todos los derechos reservados.",
    hero_sub:"Nueva temporada. La misma energía.", hero_shop_now:"Comprar ahora",
    flip_title:"Nueva Colección — Gira para Ver", recently_viewed_title:"Visto Recientemente",
    cat_clothes:"Ropa", cat_jewelry:"Joyería", cat_bestsales:"Más Vendidos", cat_trending:"Tendencias",
    cat_fragrance:"Perfumería", shoplook_title:"Compra el Look", shop_label:"Comprar",
    intro_tag:"COLECCIÓN 2026", intro_skip:"Clic para omitir",
    new_arrivals:"Novedades", trending_now:"Tendencias Ahora", sale_banner_sub:"Hasta 50% de descuento",
    on_sale_now:"En Oferta", all_footwear:"Todo el Calzado",
    cart_title:"Tu Carrito", checkout_title:"Pago", search_placeholder:"Buscar productos...",
    profile_create_title:"Crear Perfil",
    profile_create_sub:"Ingresa tu nombre y correo para guardar un perfil en este dispositivo. Luego podrás cambiar tu nombre y foto desde tu página de perfil.",
    name_placeholder:"Nombre", email_placeholder:"Correo electrónico", my_profile_title:"Mi Perfil",
    change_photo:"Cambiar foto", save_btn:"Guardar", logout_btn:"Cerrar sesión",
    about_title:"Sobre Aria",
    about_text:"Aria es una marca de ropa basada en líneas limpias, confianza serena y prendas duraderas. Este es un texto provisional — escribe aquí la historia real de tu marca cuando sepas qué quieres contar.",
    loading_text:"Cargando…",
    find_store_p:"Cuando tengas direcciones reales de tiendas, agrégalas aquí — idealmente con un mapa incorporado.",
    become_member_p:"Explica aquí tu programa de membresía o fidelidad: beneficios, cómo unirse, cómo funcionan los puntos.",
    get_help_p:"Un centro de ayuda — enlaza a preguntas frecuentes o agrega un formulario de contacto aquí.",
    order_status_p:"Los clientes buscarían su pedido aquí. Para que funcione de verdad se necesita un backend conectado a una base de datos real de pedidos.",
    shipping_p:"Explica aquí tus costos de envío, tiempos de entrega y transportistas.",
    returns_p:"Explica tu política de devoluciones y cómo iniciar una.",
    contact_p:"Agrega aquí tu correo de soporte real, teléfono o un formulario de contacto.",
    privacy_policy_p:"Aquí va el texto real de tu política de privacidad — qué datos recopilas y cómo se usan. Considera un generador de políticas o revisión legal antes de lanzar.",
    feedback_p:"Agrega aquí un breve formulario para que los clientes compartan su opinión.",
    payment_p:"Enumera los métodos de pago que aceptarás (tarjetas, PayPal, Apple Pay, etc.).",
    official_store_p:"Confirma aquí las ubicaciones de tu tienda oficial y la información de autenticidad.",
    terms_p:"Aquí van los términos y condiciones de tu sitio — también conviene una plantilla o revisión legal antes de lanzar.",
    cart_empty:"Tu carrito está vacío.", continue_shopping:"Seguir comprando",
    remove_btn:"Eliminar", total_label:"Total", checkout_btn:"Continuar al Pago",
    full_name_placeholder:"Nombre completo", shipping_address_placeholder:"Dirección de envío",
    place_order_btn:"Realizar pedido", checkout_note:"Este es un pago de demostración — no se procesa ningún pago real. Una tienda real conectaría esto a un proveedor de pagos y un backend.",
    order_confirmed_title:"¡Gracias!", order_confirmed_text:"Tu pedido ha sido realizado.", back_to_shop:"Volver a la tienda",
    no_products_found:"No se encontraron productos.", one_size:"Talla única", select_size:"Elegir talla",
    add_to_cart_btn:"Añadir al carrito", added_to_cart:"añadido a tu carrito",
    product_not_found_title:"Artículo no encontrado", product_not_found_text:"Este artículo puede estar agotado o haber cambiado de ubicación.",
    profile_updated_toast:"Perfil actualizado",
    nav_wishlist:"Favoritos", wishlist_title:"Tus Favoritos", wishlist_empty:"Tu lista de favoritos está vacía.", added_to_wishlist:"guardado en tus favoritos", removed_from_wishlist:"eliminado de tus favoritos", size_guide_link:"Guía de tallas", size_guide_title:"Guía de Tallas", size_guide_close:"Cerrar", promo_code_placeholder:"Código promocional", apply_promo_btn:"Aplicar", promo_applied:"Código aplicado", promo_invalid:"Código no válido", discount_label:"Descuento", badge_new:"Nuevo", badge_sale:"Oferta", quick_view_btn:"Vista rápida", view_item_btn:"Ver artículo", close_quickview_label:"Cerrar vista rápida", sg_size_col:"Talla", sg_chest_col:"Pecho (cm)", sg_waist_col:"Cintura (cm)", sg_hip_col:"Cadera (cm)", product_desc_suffix:"Confeccionada con materiales premium y el acabado característico de Aria, esta prenda está hecha para moverse contigo.", marquee_text:"ENVÍO GRATIS EN PEDIDOS SUPERIORES A $75 &nbsp;&#10022;&nbsp; NUEVA COLECCIÓN DISPONIBLE &nbsp;&#10022;&nbsp; ÚNETE A ARIA PARA ACCESO ANTICIPADO &nbsp;&#10022;&nbsp; "
  },
  fr: {
    nav_about:"À propos", nav_men:"Homme", nav_women:"Femme", nav_sale:"Soldes",
    nav_signin:"Connexion", nav_cart:"Panier", nav_search:"Rechercher",
    footer_resources:"Ressources", footer_help:"Aide & Support", footer_privacy_col:"Confidentialité", footer_terms_col:"Conditions",
    footer_find_store:"Trouver un Magasin", footer_become_member:"Devenir Membre", footer_get_help:"Obtenir de l'Aide", footer_footwear:"Chaussures",
    footer_order_status:"Statut de Commande", footer_shipping:"Livraison", footer_returns:"Retours", footer_contact:"Nous Contacter",
    footer_privacy_policy:"Politique de Confidentialité", footer_feedback:"Avis", footer_payment:"Moyens de Paiement",
    footer_official_store:"Boutique Officielle", footer_terms_of_use:"Conditions d'Utilisation",
    newsletter_text:"Inscrivez-vous pour recevoir les actualités d'Aria",
    newsletter_email_placeholder:"Votre email", country_us:"États-Unis", country_ca:"Canada", country_uk:"Royaume-Uni", country_other:"Autre",
    newsletter_button:"S'inscrire", newsletter_success:"Inscription réussie !",
    copyright_text:"© 2026 ARIA. Tous droits réservés.",
    hero_sub:"Nouvelle saison. Même énergie.", hero_shop_now:"Acheter maintenant",
    flip_title:"Nouvelle Collection — Retournez Pour Voir", recently_viewed_title:"Vus Récemment",
    cat_clothes:"Vêtements", cat_jewelry:"Bijoux", cat_bestsales:"Meilleures Ventes", cat_trending:"Tendances",
    cat_fragrance:"Parfumerie", shoplook_title:"Shoppez le Look", shop_label:"Boutique",
    intro_tag:"COLLECTION 2026", intro_skip:"Cliquez pour passer",
    new_arrivals:"Nouveautés", trending_now:"Tendance en ce Moment", sale_banner_sub:"Jusqu'à 50% de réduction",
    on_sale_now:"En Solde", all_footwear:"Toutes les Chaussures",
    cart_title:"Votre Panier", checkout_title:"Paiement", search_placeholder:"Rechercher des produits...",
    profile_create_title:"Créer un Profil",
    profile_create_sub:"Entrez votre nom et email pour enregistrer un profil sur cet appareil. Vous pourrez ensuite modifier votre nom et votre photo depuis votre page de profil.",
    name_placeholder:"Nom", email_placeholder:"Email", my_profile_title:"Mon Profil",
    change_photo:"Changer la photo", save_btn:"Enregistrer", logout_btn:"Déconnexion",
    about_title:"À propos d'Aria",
    about_text:"Aria est une marque de vêtements construite autour de lignes épurées, d'une confiance tranquille et de pièces durables. Ceci est un texte provisoire — écrivez ici la vraie histoire de votre marque une fois que vous saurez quoi dire.",
    loading_text:"Chargement…",
    find_store_p:"Une fois que vous avez de vraies adresses de magasins, listez-les ici — idéalement avec une carte intégrée.",
    become_member_p:"Expliquez ici votre programme de fidélité : avantages, comment adhérer, fonctionnement des points.",
    get_help_p:"Un centre d'aide — renvoyez vers une FAQ ou ajoutez un formulaire de contact ici.",
    order_status_p:"Les clients y consulteraient leur commande. Pour que cela fonctionne réellement, il faut un backend connecté à une vraie base de données de commandes.",
    shipping_p:"Expliquez ici vos frais de port, délais de livraison et transporteurs.",
    returns_p:"Expliquez votre politique de retour et comment un client peut en démarrer un.",
    contact_p:"Ajoutez ici votre vrai email d'assistance, votre téléphone ou un formulaire de contact.",
    privacy_policy_p:"Le vrai texte de votre politique de confidentialité va ici — quelles données vous collectez et comment elles sont utilisées. Envisagez un générateur de politique ou une relecture juridique avant le lancement.",
    feedback_p:"Ajoutez ici un court formulaire pour que les clients partagent leur avis.",
    payment_p:"Listez les moyens de paiement acceptés (cartes, PayPal, Apple Pay, etc.).",
    official_store_p:"Confirmez ici l'emplacement de votre boutique officielle et les informations d'authenticité.",
    terms_p:"Les conditions générales de votre site vont ici — une relecture juridique avant le lancement est également recommandée.",
    cart_empty:"Votre panier est vide.", continue_shopping:"Continuer mes achats",
    remove_btn:"Retirer", total_label:"Total", checkout_btn:"Passer au Paiement",
    full_name_placeholder:"Nom complet", shipping_address_placeholder:"Adresse de livraison",
    place_order_btn:"Passer la commande", checkout_note:"Ceci est un paiement de démonstration — aucun paiement réel n'est effectué. Une vraie boutique connecterait ceci à un prestataire de paiement et un backend.",
    order_confirmed_title:"Merci !", order_confirmed_text:"Votre commande a été passée.", back_to_shop:"Retour à la boutique",
    no_products_found:"Aucun produit trouvé.", one_size:"Taille unique", select_size:"Choisir la taille",
    add_to_cart_btn:"Ajouter au panier", added_to_cart:"ajouté à votre panier",
    product_not_found_title:"Article introuvable", product_not_found_text:"Cet article est peut-être épuisé ou son emplacement a changé.",
    profile_updated_toast:"Profil mis à jour",
    nav_wishlist:"Favoris", wishlist_title:"Vos Favoris", wishlist_empty:"Votre liste de favoris est vide.", added_to_wishlist:"ajouté à vos favoris", removed_from_wishlist:"retiré de vos favoris", size_guide_link:"Guide des tailles", size_guide_title:"Guide des Tailles", size_guide_close:"Fermer", promo_code_placeholder:"Code promo", apply_promo_btn:"Appliquer", promo_applied:"Code promo appliqué", promo_invalid:"Code invalide", discount_label:"Réduction", badge_new:"Nouveau", badge_sale:"Promo", quick_view_btn:"Aperçu rapide", view_item_btn:"Voir l'article", close_quickview_label:"Fermer l'aperçu rapide", sg_size_col:"Taille", sg_chest_col:"Poitrine (cm)", sg_waist_col:"Taille (cm)", sg_hip_col:"Hanches (cm)", product_desc_suffix:"Confectionnée dans des matériaux premium et finie avec la touche signature d'Aria, cette pièce est faite pour vous accompagner.", marquee_text:"LIVRAISON GRATUITE DÈS 75$ D'ACHAT &nbsp;&#10022;&nbsp; NOUVELLE COLLECTION DISPONIBLE &nbsp;&#10022;&nbsp; REJOIGNEZ ARIA POUR UN ACCÈS ANTICIPÉ &nbsp;&#10022;&nbsp; "
  },
  ja: {
    nav_about:"アバウト", nav_men:"メンズ", nav_women:"レディース", nav_sale:"セール",
    nav_signin:"ログイン", nav_cart:"カート", nav_search:"検索",
    footer_resources:"リソース", footer_help:"ヘルプ＆サポート", footer_privacy_col:"プライバシー", footer_terms_col:"利用規約",
    footer_find_store:"店舗を探す", footer_become_member:"会員登録", footer_get_help:"ヘルプを見る", footer_footwear:"シューズ",
    footer_order_status:"注文状況", footer_shipping:"配送について", footer_returns:"返品", footer_contact:"お問い合わせ",
    footer_privacy_policy:"プライバシーポリシー", footer_feedback:"フィードバック", footer_payment:"お支払い方法",
    footer_official_store:"公式ストア", footer_terms_of_use:"利用規約",
    newsletter_text:"Ariaの最新情報を受け取る",
    newsletter_email_placeholder:"メールアドレス", country_us:"アメリカ", country_ca:"カナダ", country_uk:"イギリス", country_other:"その他",
    newsletter_button:"今すぐ登録", newsletter_success:"登録が完了しました！",
    copyright_text:"© 2026 ARIA. All rights reserved.",
    hero_sub:"新しいシーズン。変わらぬエネルギー。", hero_shop_now:"今すぐ購入",
    flip_title:"新作コレクション — タップして見る", recently_viewed_title:"最近見た商品",
    cat_clothes:"服", cat_jewelry:"ジュエリー", cat_bestsales:"ベストセラー", cat_trending:"トレンド",
    cat_fragrance:"フレグランス", shoplook_title:"ルックを購入", shop_label:"ショップ",
    intro_tag:"2026 コレクション", intro_skip:"クリックしてスキップ",
    new_arrivals:"新着アイテム", trending_now:"今人気", sale_banner_sub:"最大50%オフ",
    on_sale_now:"セール中", all_footwear:"すべてのシューズ",
    cart_title:"カート", checkout_title:"ご注文手続き", search_placeholder:"商品を検索...",
    profile_create_title:"プロフィール作成",
    profile_create_sub:"名前とメールアドレスを入力して、このデバイスにプロフィールを保存します。後でプロフィールページから名前と写真を変更できます。",
    name_placeholder:"名前", email_placeholder:"メールアドレス", my_profile_title:"マイプロフィール",
    change_photo:"写真を変更", save_btn:"保存", logout_btn:"ログアウト",
    about_title:"Ariaについて",
    about_text:"Ariaは、洗練されたライン、静かな自信、長く愛用できるアイテムを大切にするアパレルブランドです。これは仮のテキストです — 伝えたい内容が決まったら、本当のブランドストーリーをここに書いてください。",
    loading_text:"読み込み中…",
    find_store_p:"実際の店舗住所が決まったら、ここに一覧表示してください — 地図を埋め込むとさらに良いです。",
    become_member_p:"会員プログラムやロイヤルティプログラムについてここで説明してください：特典、参加方法、ポイントの仕組みなど。",
    get_help_p:"ヘルプセンターのハブです — よくある質問へのリンクやお問い合わせフォームを追加してください。",
    order_status_p:"お客様がここで注文を確認します。実際に機能させるには、実際の注文データベースに接続されたバックエンドが必要です。",
    shipping_p:"送料、配送日数、配送業者についてここで説明してください。",
    returns_p:"返品ポリシーと返品の開始方法について説明してください。",
    contact_p:"実際のサポート用メールアドレス、電話番号、またはお問い合わせフォームをここに追加してください。",
    privacy_policy_p:"実際のプライバシーポリシーの本文をここに記載します — どのようなデータを収集し、どう使用するか。公開前にポリシージェネレーターや法的レビューの利用を検討してください。",
    feedback_p:"お客様が意見を伝えられる簡単なフォームをここに追加してください。",
    payment_p:"受け付けるお支払い方法（カード、PayPal、Apple Payなど）をここに記載してください。",
    official_store_p:"公式店舗の所在地と真贋確認情報をここに記載してください。",
    terms_p:"サイトの利用規約をここに記載します — 公開前にテンプレートや法的レビューを受けることをお勧めします。",
    cart_empty:"カートは空です。", continue_shopping:"買い物を続ける",
    remove_btn:"削除", total_label:"合計", checkout_btn:"レジに進む",
    full_name_placeholder:"氏名", shipping_address_placeholder:"配送先住所",
    place_order_btn:"注文を確定する", checkout_note:"これはデモ用のご注文手続きです — 実際の支払いは発生しません。実際の店舗では、決済プロバイダーとバックエンドに接続されます。",
    order_confirmed_title:"ありがとうございます！", order_confirmed_text:"ご注文が確定しました。", back_to_shop:"ショップに戻る",
    no_products_found:"商品が見つかりませんでした。", one_size:"フリーサイズ", select_size:"サイズを選択",
    add_to_cart_btn:"カートに追加", added_to_cart:"がカートに追加されました",
    product_not_found_title:"商品が見つかりません", product_not_found_text:"この商品は完売したか、掲載場所が変更された可能性があります。",
    profile_updated_toast:"プロフィールを更新しました",
    nav_wishlist:"お気に入り", wishlist_title:"お気に入り", wishlist_empty:"お気に入りリストは空です。", added_to_wishlist:"お気に入りに追加しました", removed_from_wishlist:"お気に入りから削除しました", size_guide_link:"サイズガイド", size_guide_title:"サイズガイド", size_guide_close:"閉じる", promo_code_placeholder:"プロモーションコード", apply_promo_btn:"適用", promo_applied:"プロモーションコードが適用されました", promo_invalid:"無効なコードです", discount_label:"割引", badge_new:"新着", badge_sale:"セール", quick_view_btn:"クイックビュー", view_item_btn:"商品を見る", close_quickview_label:"クイックビューを閉じる", sg_size_col:"サイズ", sg_chest_col:"バスト (cm)", sg_waist_col:"ウエスト (cm)", sg_hip_col:"ヒップ (cm)", product_desc_suffix:"上質な素材とAriaならではのディテールで仕上げたこのアイテムは、あなたの毎日に寄り添います。", marquee_text:"$75以上のご注文で送料無料 &nbsp;&#10022;&nbsp; 新作コレクション登場 &nbsp;&#10022;&nbsp; 先行アクセスはARIAへご登録を &nbsp;&#10022;&nbsp; "
  }
};

const SUPPORTED_LANGS = ['en', 'mn', 'es', 'fr', 'ja'];
const LANG_META = {
  en: { flag: '🇬🇧', code: 'EN' },
  mn: { flag: '🇲🇳', code: 'MN' },
  es: { flag: '🇪🇸', code: 'ES' },
  fr: { flag: '🇫🇷', code: 'FR' },
  ja: { flag: '🇯🇵', code: 'JA' }
};

function getLang() {
  const stored = localStorage.getItem('ariaLang');
  return SUPPORTED_LANGS.includes(stored) ? stored : 'mn';
}

function t(key) {
  const lang = getLang();
  return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.mn[key] || key;
}

function applyLanguage() {
  const lang = getLang();
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val !== undefined) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val !== undefined) el.setAttribute('placeholder', val);
  });

  const flagEl = document.getElementById('lang-switch-flag');
  const codeEl = document.getElementById('lang-switch-code');
  if (flagEl && LANG_META[lang]) flagEl.textContent = LANG_META[lang].flag;
  if (codeEl && LANG_META[lang]) codeEl.textContent = LANG_META[lang].code;

  document.querySelectorAll('#lang-switch-menu button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function refreshDynamicContent() {
  if (typeof renderCategoryRows === 'function') renderCategoryRows();
  if (typeof renderShopTheLook === 'function') renderShopTheLook();
  if (typeof renderFlipDrop === 'function') renderFlipDrop();
  if (typeof renderProductPage === 'function') renderProductPage();
  if (typeof renderFootwearRow === 'function') renderFootwearRow();
  if (typeof renderRecentlyViewedRow === 'function') renderRecentlyViewedRow();
  if (typeof renderCart === 'function') renderCart();
  if (typeof renderCheckout === 'function') renderCheckout();
  if (typeof renderWishlistPage === 'function') renderWishlistPage();
  if (typeof updateSigninLink === 'function') updateSigninLink();
  const marqueeSpan = document.querySelector('.aria-marquee-track span');
  if (marqueeSpan) marqueeSpan.innerHTML = t('marquee_text').repeat(2);
  const searchInput = document.getElementById('search-input');
  if (searchInput && searchInput.value && typeof renderSearchResults === 'function') {
    renderSearchResults(searchInput.value);
  }
}

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  localStorage.setItem('ariaLang', lang);
  const flashEl = document.body;
  flashEl.classList.add('lang-transition');
  setTimeout(() => {
    applyLanguage();
    refreshDynamicContent();
    setTimeout(() => flashEl.classList.remove('lang-transition'), 220);
  }, 90);
}

function newsletterSubmit(e) {
  e.preventDefault();
  showToast(t('newsletter_success'));
  e.target.reset();
}

function setupLangSwitch() {
  const btn = document.getElementById('lang-switch-btn');
  const menu = document.getElementById('lang-switch-menu');
  const wrap = document.getElementById('lang-switch');
  if (!btn || !menu || !wrap) return;

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.querySelectorAll('button[data-lang]').forEach(item => {
    item.addEventListener('click', function () {
      setLanguage(this.dataset.lang);
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function () {
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
}

function setCurrencyAndRefresh(cur) {
  if (!SUPPORTED_CURRENCIES.includes(cur)) return;
  setCurrency(cur);
  const codeEl = document.getElementById('currency-switch-code');
  if (codeEl) codeEl.textContent = cur;
  document.querySelectorAll('#currency-switch-menu button').forEach(b => {
    b.classList.toggle('active', b.dataset.currency === cur);
  });
  refreshDynamicContent();
  if (typeof renderCart === 'function') renderCart();
  if (typeof renderCheckout === 'function') renderCheckout();
  if (typeof renderWishlistPage === 'function') renderWishlistPage();
}

function setupCurrencySwitch() {
  const btn = document.getElementById('currency-switch-btn');
  const menu = document.getElementById('currency-switch-menu');
  const wrap = document.getElementById('currency-switch');
  if (!btn || !menu || !wrap) return;

  const codeEl = document.getElementById('currency-switch-code');
  const current = getCurrency();
  if (codeEl) codeEl.textContent = current;
  menu.querySelectorAll('button[data-currency]').forEach(b => {
    b.classList.toggle('active', b.dataset.currency === current);
  });

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.querySelectorAll('button[data-currency]').forEach(item => {
    item.addEventListener('click', function () {
      setCurrencyAndRefresh(this.dataset.currency);
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function () {
    wrap.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
}

// ---------------- Theme (smooth color cross-fade) ----------------
const SUPPORTED_THEMES = ['noir', 'blood', 'ocean', 'royal', 'sunset', 'emerald', 'gold', 'rose', 'indigo', 'ice'];

function getTheme() {
  const stored = localStorage.getItem('ariaTheme');
  return SUPPORTED_THEMES.includes(stored) ? stored : 'noir';
}

function nextTheme() {
  const cur = getTheme();
  const idx = SUPPORTED_THEMES.indexOf(cur);
  return SUPPORTED_THEMES[(idx + 1) % SUPPORTED_THEMES.length];
}

function paintThemeSwitchUI() {
  document.querySelectorAll('.theme-swatch-dot').forEach(dot => {
    dot.style.background = 'var(--accent)';
    dot.style.boxShadow = '0 0 6px var(--accent)';
  });
}

function switchTheme(theme, evt) {
  if (!SUPPORTED_THEMES.includes(theme) || theme === getTheme()) return;

  const btn = document.getElementById('theme-switch-btn');
  if (btn) {
    btn.classList.remove('spin');
    void btn.offsetWidth;
    btn.classList.add('spin');
  }

  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ariaTheme', theme);
  paintThemeSwitchUI();
}

function setupThemeSwitch() {
  const btn = document.getElementById('theme-switch-btn');
  if (!btn) return;
  paintThemeSwitchUI();
  btn.addEventListener('click', function (e) {
    switchTheme(nextTheme(), e);
  });
}


function ensureSizeGuideModal() {
  let modal = document.getElementById('aria-sizeguide');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'aria-sizeguide';
  modal.className = 'aria-sizeguide-overlay';
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeSizeGuide();
  });
  document.body.appendChild(modal);
  return modal;
}

function openSizeGuide() {
  const modal = ensureSizeGuideModal();
  const rows = [
    ['XS', '82', '64', '88'],
    ['S', '88', '70', '94'],
    ['M', '94', '76', '100'],
    ['L', '100', '82', '106'],
    ['XL', '106', '88', '112'],
    ['2XL', '112', '94', '118'],
    ['3XL', '118', '100', '124']
  ];
  modal.innerHTML =
    '<div class="aria-sizeguide-panel">' +
      '<button type="button" class="aria-sizeguide-close" onclick="closeSizeGuide()" aria-label="' + t('size_guide_close') + '">&times;</button>' +
      '<h2>' + t('size_guide_title') + '</h2>' +
      '<table class="size-guide-table"><thead><tr>' +
        '<th>' + t('sg_size_col') + '</th><th>' + t('sg_chest_col') + '</th><th>' + t('sg_waist_col') + '</th><th>' + t('sg_hip_col') + '</th>' +
      '</tr></thead><tbody>' +
        rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('') +
      '</tbody></table>' +
    '</div>';
  modal.classList.add('open');
  document.body.classList.add('quickview-lock');
}

function closeSizeGuide() {
  const modal = document.getElementById('aria-sizeguide');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('quickview-lock');
}

// ---------------- Cart ----------------
function getCart() {
  return JSON.parse(localStorage.getItem('ariaCart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('ariaCart', JSON.stringify(cart));
  updateCartBadge(true);
}

// ---------------- Currency ----------------
const CURRENCY_RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149, MNT: 3450 };
const CURRENCY_SYMBOLS = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', MNT: '₮' };
const CURRENCY_DECIMALS = { USD: 2, EUR: 2, GBP: 2, JPY: 0, MNT: 0 };
const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'MNT'];

function getCurrency() {
  const stored = localStorage.getItem('ariaCurrency');
  return SUPPORTED_CURRENCIES.includes(stored) ? stored : 'USD';
}
function setCurrency(cur) {
  localStorage.setItem('ariaCurrency', cur);
}
function formatPrice(usdAmount) {
  const cur = getCurrency();
  const rate = CURRENCY_RATES[cur];
  const decimals = CURRENCY_DECIMALS[cur];
  const amount = usdAmount * rate;
  const formatted = amount.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return CURRENCY_SYMBOLS[cur] + formatted;
}

// ---------------- Wishlist ----------------
function getWishlist() {
  return JSON.parse(localStorage.getItem('ariaWishlist') || '[]');
}
function saveWishlist(list) {
  localStorage.setItem('ariaWishlist', JSON.stringify(list));
  updateWishlistBadge(true);
  document.querySelectorAll('.aria-heart').forEach(syncHeartState);
}
function isWishlisted(id) {
  return getWishlist().includes(id);
}

// ---------------- UI sound effects (synthesized, no external audio files) ----------------
let _ariaAudioCtx = null;
function getAriaAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!_ariaAudioCtx) _ariaAudioCtx = new AC();
  if (_ariaAudioCtx.state === 'suspended') _ariaAudioCtx.resume();
  return _ariaAudioCtx;
}
function playAriaTone(freq, duration, opts) {
  opts = opts || {};
  const ctx = getAriaAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = opts.wave || 'sine';
  osc.frequency.setValueAtTime(freq, now);
  if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(opts.slideTo, now + duration);
  const peak = opts.volume != null ? opts.volume : 0.11;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}
function soundClick() {
  playAriaTone(680, 0.065, { wave: 'sine', slideTo: 520, volume: 0.09 });
}
function soundToggleOn() {
  playAriaTone(540, 0.05, { wave: 'sine', slideTo: 860, volume: 0.11 });
}
function soundToggleOff() {
  playAriaTone(680, 0.05, { wave: 'sine', slideTo: 400, volume: 0.08 });
}
function soundSuccess() {
  playAriaTone(660, 0.06, { wave: 'sine', slideTo: 880, volume: 0.12 });
  setTimeout(() => playAriaTone(990, 0.08, { wave: 'sine', slideTo: 1180, volume: 0.10 }), 55);
}
function setupUiSounds() {
  const SELECTOR = [
    '.btn-primary', '.icon-link', 'a.item-card', '.size-btn', '.quick-view-btn',
    '.lang-switch-menu button', '.currency-switch-menu button', '.theme-switch-btn',
    '.aria-to-top', '.feature-banner', '.mosaic-tile', '.flip-card', '.promo-apply-btn',
    '.size-guide-link', '.profile-avatar-edit', '.profile-logout', 'button:not(.aria-heart)'
  ].join(', ');
  document.addEventListener('click', function (e) {
    const el = e.target.closest(SELECTOR);
    if (!el) return;
    if (el.classList.contains('aria-heart') || el.classList.contains('btn-add-cart')) return;
    soundClick();
  }, { capture: true });
}

function toggleWishlist(id, evt) {
  if (evt) { evt.preventDefault(); evt.stopPropagation(); }
  let list = getWishlist();
  const p = PRODUCTS.find(x => x.id === id);
  const name = p ? translateProductName(p) : id;
  if (list.includes(id)) {
    list = list.filter(x => x !== id);
    showToast(name + ' ' + t('removed_from_wishlist'));
    soundToggleOff();
  } else {
    list.push(id);
    showToast(name + ' ' + t('added_to_wishlist'));
    soundToggleOn();
  }
  saveWishlist(list);
  if (typeof renderWishlistPage === 'function') renderWishlistPage();
}
function syncHeartState(el) {
  el.classList.toggle('is-active', isWishlisted(el.dataset.wishId));
}
function updateWishlistBadge(pulse) {
  const count = getWishlist().length;
  const badge = document.getElementById('wishlist-badge');
  if (badge) {
    badge.textContent = count > 0 ? ' (' + count + ')' : '';
    if (pulse) {
      badge.classList.remove('badge-pulse');
      void badge.offsetWidth;
      badge.classList.add('badge-pulse');
    }
  }
}
function heartButtonHTML(id) {
  return '<button type="button" class="aria-heart" data-wish-id="' + id + '" onclick="toggleWishlist(\'' + id + '\', event)" aria-label="wishlist">' +
    '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 21s-7.5-4.7-10.2-9.3C.1 8.6 1.4 4.9 5 3.9c2.1-.6 4.2.3 5.5 2.1C11.8 4.2 13.9 3.3 16 3.9c3.6 1 4.9 4.7 3.2 7.8C19.5 16.3 12 21 12 21z"/></svg>' +
  '</button>';
}
function renderWishlistPage() {
  const container = document.getElementById('wishlist-container');
  if (!container) return;
  const list = getWishlist();
  if (list.length === 0) {
    container.innerHTML = '<p>' + t('wishlist_empty') + '</p><a href="index.html" class="btn-primary">' + t('continue_shopping') + '</a>';
    return;
  }
  const items = list.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = '<div class="scroll-row wishlist-grid">' + items.map(productCardHTML).join('') + '</div>';
  attachTiltEffects();
  setupImageLoadIn();
  document.querySelectorAll('.aria-heart').forEach(syncHeartState);
}

// ---------------- Star ratings (seeded per product, deterministic) ----------------
function seededRating(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  const h = Math.abs(hash);
  const rating = (4.0 + (h % 21) / 20).toFixed(1);
  const count = 24 + (h % 260);
  return { rating: rating, count: count };
}
function ratingStarsHTML(id) {
  const r = seededRating(id);
  const full = Math.round(parseFloat(r.rating));
  let stars = '';
  for (let i = 0; i < 5; i++) stars += i < full ? '★' : '☆';
  return '<div class="rating-row"><span class="rating-stars">' + stars + '</span><span class="rating-count">' + r.rating + ' (' + r.count + ')</span></div>';
}

function spawnConfetti(x, y) {
  const colors = ['#D4FF3D', '#FF6FD4', '#3DD4FF', '#FFD93D', '#ffffff'];
  const count = 18;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'aria-confetti-piece';
    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 90;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance - 40;
    piece.style.left = x + 'px';
    piece.style.top = y + 'px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--confetti-end', 'translate(' + endX + 'px, ' + endY + 'px)');
    piece.style.setProperty('--confetti-spin', (Math.random() * 720 - 360) + 'deg');
    piece.style.animation = 'aria-confetti-burst ' + (0.6 + Math.random() * 0.4) + 's ease-out forwards';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1100);
  }
}

function addToCartUI(id, evt, size) {
  const cart = getCart();
  const p = PRODUCTS.find(x => x.id === id);
  const price = priceForSelection(p, size);
  const key = size ? id + '|' + size : id;
  const existing = cart.find(i => (i.size ? i.id + '|' + i.size : i.id) === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: id, qty: 1, size: size || null, price: price });
  }
  saveCart(cart);
  showToast((p ? translateProductName(p) : id) + (size ? ' (' + size + ')' : '') + ' ' + t('added_to_cart'));
  soundSuccess();
  if (evt && evt.clientX !== undefined) {
    spawnConfetti(evt.clientX, evt.clientY);
  }
}

function removeFromCart(key) {
  let cart = getCart();
  cart = cart.filter(i => (i.size ? i.id + '|' + i.size : i.id) !== key);
  saveCart(cart);
  renderCart();
}

function updateCartBadge(pulse) {
  const cart = getCart();
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = count > 0 ? ' (' + count + ')' : '';
    if (pulse) {
      badge.classList.remove('badge-pulse');
      void badge.offsetWidth;
      badge.classList.add('badge-pulse');
      const cartLink = badge.closest('.icon-link');
      if (cartLink) {
        cartLink.classList.remove('cart-bounce');
        void cartLink.offsetWidth;
        cartLink.classList.add('cart-bounce');
      }
    }
  }
}

function renderCart() {
  const container = document.getElementById('cart-container');
  if (!container) return;
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = '<p>' + t('cart_empty') + '</p><a href="index.html" class="btn-primary">' + t('continue_shopping') + '</a>';
    return;
  }
  let total = 0;
  let rows = '';
  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const price = item.price != null ? item.price : p.price;
    const lineTotal = price * item.qty;
    total += lineTotal;
    const key = item.size ? item.id + '|' + item.size : item.id;
    const sizeLabel = item.size ? ' (' + item.size + ')' : '';
    rows += '<div class="cart-row"><span>' + translateProductName(p) + sizeLabel + ' x' + item.qty + '</span><span>' + formatPrice(lineTotal) + '</span><button type="button" onclick="removeFromCart(\'' + key + '\')">' + t('remove_btn') + '</button></div>';
  });
  rows += '<div class="cart-total">' + t('total_label') + ': ' + formatPrice(total) + '</div>';
  rows += '<a href="checkout.html" class="btn-primary btn-checkout">' + t('checkout_btn') + '</a>';
  container.innerHTML = rows;
}

// ---------------- Checkout ----------------
const PROMO_CODES = {
  'ARIA5':  { type: 'percent', value: 5 },
  'ARIA10': { type: 'percent', value: 10 },
  'ARIA15': { type: 'percent', value: 15 },
  'ARIA20': { type: 'percent', value: 20 },
  'ARIASHIP': { type: 'shipping', value: 0 }
};

function getAppliedPromo() {
  const code = sessionStorage.getItem('ariaPromoCode');
  return code && PROMO_CODES[code] ? code : null;
}

function applyPromoCode(e) {
  e.preventDefault();
  const input = document.getElementById('promo-code-input');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  const msgEl = document.getElementById('promo-msg');
  if (PROMO_CODES[code]) {
    sessionStorage.setItem('ariaPromoCode', code);
    if (msgEl) { msgEl.textContent = t('promo_applied'); msgEl.className = 'promo-msg promo-msg--ok'; }
  } else {
    if (msgEl) { msgEl.textContent = t('promo_invalid'); msgEl.className = 'promo-msg promo-msg--bad'; }
  }
  renderCheckout();
}

function renderCheckout() {
  const container = document.getElementById('checkout-container');
  if (!container) return;
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = '<p>' + t('cart_empty') + '</p><a href="index.html" class="btn-primary">' + t('continue_shopping') + '</a>';
    return;
  }
  let total = 0;
  let rows = '';
  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const price = item.price != null ? item.price : p.price;
    const lineTotal = price * item.qty;
    total += lineTotal;
    const sizeLabel = item.size ? ' (' + item.size + ')' : '';
    rows += '<div class="cart-row"><span>' + translateProductName(p) + sizeLabel + ' x' + item.qty + '</span><span>' + formatPrice(lineTotal) + '</span></div>';
  });

  const promoCode = getAppliedPromo();
  let discount = 0;
  let promoLineHTML = '';
  if (promoCode) {
    const promo = PROMO_CODES[promoCode];
    if (promo.type === 'percent') {
      discount = total * (promo.value / 100);
      promoLineHTML = '<div class="cart-row cart-row--discount"><span>' + t('discount_label') + ' (' + promoCode + ')</span><span>-' + formatPrice(discount) + '</span></div>';
    } else if (promo.type === 'shipping') {
      promoLineHTML = '<div class="cart-row cart-row--discount"><span>' + t('discount_label') + ' (' + promoCode + ')</span><span>' + t('badge_new') + '</span></div>';
    }
  }
  const finalTotal = total - discount;

  rows += promoLineHTML;
  rows += '<div class="cart-total">' + t('total_label') + ': ' + formatPrice(finalTotal) + '</div>';
  rows +=
    '<form class="promo-form" onsubmit="applyPromoCode(event)">' +
      '<input type="text" id="promo-code-input" placeholder="' + t('promo_code_placeholder') + '" value="' + (promoCode || '') + '">' +
      '<button type="submit" class="btn-primary promo-apply-btn">' + t('apply_promo_btn') + '</button>' +
    '</form>' +
    '<p id="promo-msg" class="promo-msg"></p>' +
    '<form class="simple-form checkout-form" onsubmit="placeOrder(event)">' +
      '<input type="text" placeholder="' + t('full_name_placeholder') + '" required>' +
      '<input type="text" placeholder="' + t('shipping_address_placeholder') + '" required>' +
      '<input type="email" placeholder="' + t('email_placeholder') + '" required>' +
      '<button type="submit" class="btn-primary">' + t('place_order_btn') + ' - ' + formatPrice(finalTotal) + '</button>' +
    '</form>' +
    '<p class="checkout-note">' + t('checkout_note') + '</p>';
  container.innerHTML = rows;
}

function placeOrder(e) {
  e.preventDefault();
  localStorage.removeItem('ariaCart');
  sessionStorage.removeItem('ariaPromoCode');
  updateCartBadge();
  const container = document.getElementById('checkout-container');
  if (container) {
    container.innerHTML = '<div class="order-confirmed"><h2>' + t('order_confirmed_title') + '</h2><p>' + t('order_confirmed_text') + '</p><a href="index.html" class="btn-primary">' + t('back_to_shop') + '</a></div>';
  }
}

// ---------------- Search ----------------
function renderSearchResults(query) {
  const container = document.getElementById('search-results');
  if (!container) return;
  if (!query) {
    container.innerHTML = '';
    return;
  }
  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(p =>
    translateProductName(p).toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    categoryLabel(p.category).toLowerCase().includes(q)
  );
  if (matches.length === 0) {
    container.innerHTML = '<p>' + t('no_products_found') + '</p>';
    return;
  }
  container.innerHTML = matches.map(p =>
    '<a href="product.html?id=' + p.id + '" class="search-result-row"><span>' + translateProductName(p) + '</span><span>' + formatPrice(p.price) + '</span></a>'
  ).join('');
}

// ---------------- Category row rendering ----------------
function productCardHTML(p) {
  const badge = p.isNew ? '<span class="card-badge">' + t('badge_new') + '</span>' : (p.originalPrice ? '<span class="card-badge card-badge--sale">' + t('badge_sale') + '</span>' : '');
  const priceHTML = p.originalPrice
    ? '<p class="item-price"><span class="price-strike">' + formatPrice(p.originalPrice) + '</span> ' + formatPrice(p.price) + '</p>'
    : '<p class="item-price">' + formatPrice(p.price) + '</p>';
  return (
    '<a href="product.html?id=' + p.id + '" class="item-card reveal">' +
      '<div class="item-img-wrap">' +
        badge +
        heartButtonHTML(p.id) +
        '<img class="item-img" src="' + p.img + '" alt="' + translateProductName(p) + '" loading="lazy" onerror="this.closest(\'.item-img-wrap\').classList.add(\'img-fallback\')">' +
        '<button type="button" class="quick-view-btn" onclick="openQuickView(\'' + p.id + '\', event)">' + t('quick_view_btn') + '</button>' +
        '<span class="quick-add">' + t('view_item_btn') + '</span>' +
      '</div>' +
      '<p class="item-label">' + translateProductName(p) + '</p>' +
      ratingStarsHTML(p.id) +
      priceHTML +
    '</a>'
  );
}

function renderCategoryRows() {
  const rows = document.querySelectorAll('.scroll-row[data-category]');
  rows.forEach(row => {
    const cat = row.getAttribute('data-category');
    const items = PRODUCTS.filter(p => p.category === cat);
    row.innerHTML = items.map(productCardHTML).join('');
  });
  attachTiltEffects();
}

// ---------------- Footwear (cross-category, built from existing verified products only) ----------------
function isFootwearProduct(p) {
  const text = (p.id + ' ' + p.name).toLowerCase();
  return ['shoe', 'sneaker', 'heel', 'boot'].some(k => text.includes(k));
}

function renderFootwearRow() {
  const row = document.getElementById('footwear-row');
  if (!row) return;
  const items = PRODUCTS.filter(isFootwearProduct);
  row.innerHTML = items.map(productCardHTML).join('');
  attachTiltEffects();
}

// ---------------- Recently Viewed ----------------
function trackRecentlyViewed(id) {
  let list = JSON.parse(localStorage.getItem('ariaRecentlyViewed') || '[]');
  list = list.filter(x => x !== id);
  list.unshift(id);
  list = list.slice(0, 8);
  localStorage.setItem('ariaRecentlyViewed', JSON.stringify(list));
}

function renderRecentlyViewedRow() {
  const section = document.getElementById('recently-viewed-section');
  const row = document.getElementById('recently-viewed-row');
  if (!row) return;
  const params = new URLSearchParams(window.location.search);
  const currentId = params.get('id');
  let list = JSON.parse(localStorage.getItem('ariaRecentlyViewed') || '[]');
  list = list.filter(id => id !== currentId);
  const items = list.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  if (!items.length) {
    if (section) section.style.display = 'none';
    return;
  }
  if (section) section.style.display = '';
  row.innerHTML = items.map(productCardHTML).join('');
  attachTiltEffects();
}

// ---------------- Sizing ----------------
function sizesForProduct(p) {
  const text = (p.id + ' ' + p.name).toLowerCase();
  const isFootwear = ['shoe', 'sneaker', 'heel', 'boot'].some(k => text.includes(k));
  if (isFootwear) {
    const sizes = [];
    for (let s = 35; s <= 50; s++) sizes.push(String(s));
    return sizes;
  }
  if (p.category === 'Jewelry') {
    return [t('one_size')];
  }
  if (p.category === 'Fragrance') {
    return ['30ml', '50ml', '100ml'];
  }
  return ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];
}

// Fragrance pricing scales realistically by bottle size. p.price is the 50ml price.
const FRAGRANCE_SIZE_MULTIPLIER = { '30ml': 0.68, '50ml': 1, '100ml': 1.7 };

function priceForSelection(p, sizeLabel) {
  if (p.category === 'Fragrance' && sizeLabel && FRAGRANCE_SIZE_MULTIPLIER[sizeLabel]) {
    return Math.round(p.price * FRAGRANCE_SIZE_MULTIPLIER[sizeLabel]);
  }
  return p.price;
}

function updateProductPriceDisplay() {
  const root = document.getElementById('product-root');
  if (!root) return;
  const id = root.getAttribute('data-product-id');
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const selectedBtn = root.querySelector('.size-btn.selected');
  const size = selectedBtn ? selectedBtn.textContent : null;
  const price = priceForSelection(p, size);
  const priceEl = document.getElementById('product-price-value');
  const ctaEl = document.getElementById('product-cta-btn');
  if (priceEl) {
    priceEl.innerHTML = p.originalPrice ? ('<span class="price-strike">' + formatPrice(p.originalPrice) + '</span> ' + formatPrice(price)) : (formatPrice(price));
  }
  if (ctaEl) {
    ctaEl.textContent = t('add_to_cart_btn') + ' - ' + formatPrice(price);
    ctaEl.setAttribute('onclick', "addToCartUI('" + p.id + "', event, " + (size ? "'" + size + "'" : 'null') + ")");
  }
}

// ---------------- Single product page ----------------
function renderProductPage() {
  const root = document.getElementById('product-root');
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const p = PRODUCTS.find(x => x.id === id);

  if (!p) {
    root.innerHTML = '<div class="page-content"><h1>' + t('product_not_found_title') + '</h1><p>' + t('product_not_found_text') + '</p><a href="index.html" class="btn-primary">' + t('back_to_shop') + '</a></div>';
    return;
  }

  document.title = translateProductName(p) + ' | ARIA';
  trackRecentlyViewed(p.id);
  root.setAttribute('data-product-id', p.id);
  const blurb = categoryBlurb(p.category);
  const sizes = sizesForProduct(p);
  const defaultIndex = Math.floor(sizes.length / 2);
  const defaultSize = sizes[defaultIndex];
  const initialPrice = priceForSelection(p, defaultSize);
  const priceHTML = p.originalPrice
    ? '<span class="price-strike">' + formatPrice(p.originalPrice) + '</span> ' + formatPrice(initialPrice)
    : formatPrice(initialPrice);

  root.innerHTML =
    '<div class="product-page">' +
      '<div class="product-image-wrap">' +
        heartButtonHTML(p.id) +
        '<img class="product-image" src="' + p.img + '" alt="' + translateProductName(p) + '">' +
      '</div>' +
      '<div class="product-info">' +
        '<p class="product-category">' + categoryLabel(p.category) + '</p>' +
        '<h1>' + translateProductName(p) + '</h1>' +
        ratingStarsHTML(p.id) +
        '<p class="product-price" id="product-price-value">' + priceHTML + '</p>' +
        '<p class="product-desc">' + blurb + ' ' + t('product_desc_suffix') + '</p>' +
        '<p class="size-label">' + t('select_size') +
          (sizes[0] === 'XS' ? ' &middot; <button type="button" class="size-guide-link" onclick="openSizeGuide()">' + t('size_guide_link') + '</button>' : '') +
        '</p>' +
        '<div class="size-row">' +
          sizes.map((s, i) => '<button type="button" class="size-btn' + (i === defaultIndex ? ' selected' : '') + '" onclick="selectSize(this)">' + s + '</button>').join('') +
        '</div>' +
        '<button type="button" class="btn-primary btn-add-cart" id="product-cta-btn" onclick="addToCartUI(\'' + p.id + '\', event, ' + (p.category === 'Fragrance' ? "'" + defaultSize + "'" : 'null') + ')">' + t('add_to_cart_btn') + ' - ' + formatPrice(initialPrice) + '</button>' +
        '<a href="index.html" class="back-link">&larr; ' + t('back_to_shop') + '</a>' +
      '</div>' +
    '</div>';

  observeReveals();
  attachTiltEffects();
  setupProductZoom();
  document.querySelectorAll('.aria-heart').forEach(syncHeartState);
}

// ---------------- Product image magnifier (hover to zoom in on detail) ----------------
function setupProductZoom() {
  const wrap = document.querySelector('.product-image-wrap');
  const img = wrap ? wrap.querySelector('.product-image') : null;
  if (!wrap || !img) return;
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;

  wrap.classList.add('zoomable');
  const lens = document.createElement('div');
  lens.className = 'zoom-lens';
  wrap.appendChild(lens);

  wrap.addEventListener('mouseenter', () => {
    lens.style.backgroundImage = 'url(' + img.src + ')';
    lens.classList.add('active');
  });
  wrap.addEventListener('mouseleave', () => lens.classList.remove('active'));
  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    lens.style.backgroundPosition = px + '% ' + py + '%';
    lens.style.left = x + 'px';
    lens.style.top = y + 'px';
  });
}

function selectSize(btn) {
  const row = btn.parentElement;
  row.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  updateProductPriceDisplay();
}

// ---------------- Toast ----------------
function showToast(message) {
  let toast = document.getElementById('aria-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'aria-toast';
    toast.className = 'aria-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove('show');
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------------- Announcement marquee (injected site-wide) ----------------
function injectMarquee() {
  if (document.querySelector('.aria-marquee')) return;
  const header = document.querySelector('.site-header');
  if (!header) return;
  const text = t('marquee_text');
  const bar = document.createElement('div');
  bar.className = 'aria-marquee';
  bar.innerHTML = '<div class="aria-marquee-track"><span>' + text.repeat(2) + '</span></div>';
  header.parentNode.insertBefore(bar, header);
  // Keep the sticky header pinned right below the marquee, whatever its rendered height is.
  requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--marquee-h', bar.offsetHeight + 'px');
  });
}

// ---------------- 3D tilt + zoom-detail hover (product images only) ----------------
function handleTiltMove(e) {
  const wrap = e.currentTarget;
  const rect = wrap.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rx = (px - 0.5) * 16;
  const ry = (0.5 - py) * 16;
  wrap.style.setProperty('--rx', rx.toFixed(2) + 'deg');
  wrap.style.setProperty('--ry', ry.toFixed(2) + 'deg');
  wrap.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
  wrap.style.setProperty('--my', (py * 100).toFixed(1) + '%');
  const img = wrap.querySelector('img');
  if (img) {
    const dx = (px - 0.5) * -22;
    const dy = (py - 0.5) * -22;
    img.style.transform = 'scale(1.2) translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
  }
}
function resetTilt(e) {
  const wrap = e.currentTarget;
  wrap.style.setProperty('--rx', '0deg');
  wrap.style.setProperty('--ry', '0deg');
  const img = wrap.querySelector('img');
  if (img) img.style.transform = '';
}
function attachTiltEffects() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return; // skip on touch devices
  document.querySelectorAll('.item-img-wrap, .product-image-wrap, .mosaic-tile').forEach(wrap => {
    if (wrap.dataset.tiltBound) return;
    wrap.dataset.tiltBound = 'true';
    wrap.addEventListener('mousemove', handleTiltMove);
    wrap.addEventListener('mouseleave', resetTilt);
  });
}

// ---------------- Scroll reveal ----------------
let revealObserver;
function observeReveals() {
  const targets = document.querySelectorAll('.category-row, .page-banner, .page-content, .hero-content, .item-card:not(.in-view), .product-page');
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  targets.forEach(t => {
    t.classList.add('reveal');
    revealObserver.observe(t);
  });
}

// ---------------- Hero video graceful fallback ----------------
function setupHeroVideo() {
  const video = document.querySelector('.hero-video');
  if (!video) return;
  video.addEventListener('error', () => {
    document.querySelector('.hero')?.classList.add('hero--no-video');
  }, true);
  setTimeout(() => {
    if (video.readyState === 0) {
      document.querySelector('.hero')?.classList.add('hero--no-video');
    }
  }, 4000);
}

function renderShopTheLook() {
  const grid = document.getElementById('mosaic-grid');
  if (!grid) return;
  const picks = ['puffer-jacket', 'gold-necklace', 'vintage-denim', 'studio-sneakers', 'dress', 'sunglasses', 'shoulder-bag', 'jacket'];
  const tallSlots = [0, 3];
  const html = picks.map((id, i) => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    const tallClass = tallSlots.includes(i) ? ' tall' : '';
    return '<a href="product.html?id=' + p.id + '" class="mosaic-tile' + tallClass + '">' +
      '<img src="' + p.img + '" alt="' + translateProductName(p) + '" loading="lazy">' +
      '<span class="mosaic-tile-label">' + translateProductName(p) + '</span>' +
    '</a>';
  }).join('');
  grid.innerHTML = html;
  attachTiltEffects();
}

// ---------------- New Drop: 3D flip cards ----------------
function renderFlipDrop() {
  const grid = document.getElementById('flip-grid');
  if (!grid) return;
  const picks = ['puffer', 'gold-necklace', 'studio-sneakers', 'vintage-denim', 'fragrance-noir', 'jumpsuit'];
  grid.innerHTML = picks.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    const blurb = categoryBlurb(p.category);
    return (
      '<div class="flip-card">' +
        '<div class="flip-card-inner">' +
          '<div class="flip-card-face flip-card-front">' +
            (p.isNew ? '<span class="flip-card-tag">Шинэ</span>' : '') +
            '<img src="' + p.img + '" alt="' + translateProductName(p) + '" loading="lazy">' +
          '</div>' +
          '<div class="flip-card-face flip-card-back">' +
            '<h3>' + translateProductName(p) + '</h3>' +
            '<p>' + blurb + '</p>' +
            '<span class="flip-card-back-price">' + formatPrice(p.price) + '</span>' +
            '<a href="product.html?id=' + p.id + '" class="btn-primary">' + t('view_item_btn') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}

// ---------------- Hero parallax (cursor-driven depth) ----------------
function setupHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    hero.style.setProperty('--hx', (px * 30).toFixed(1));
    hero.style.setProperty('--hy', (py * 30).toFixed(1));
  });
  hero.addEventListener('mouseleave', () => {
    hero.style.setProperty('--hx', 0);
    hero.style.setProperty('--hy', 0);
  });
}

// ---------------- Magnetic buttons (subtle attraction toward cursor) ----------------
function setupMagneticButtons() {
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.btn-primary, .icon-link').forEach(el => {
    if (el.dataset.magBound) return;
    el.dataset.magBound = 'true';
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const mx = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const my = (e.clientY - rect.top - rect.height / 2) * 0.25;
      el.style.setProperty('--mgx', mx.toFixed(1) + 'px');
      el.style.setProperty('--mgy', my.toFixed(1) + 'px');
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--mgx', '0px');
      el.style.setProperty('--mgy', '0px');
    });
  });
}

// ---------------- Feature banner 3D tilt (same physics family as product tilt) ----------------
function setupBannerTilt() {
  if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.feature-banner').forEach(el => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = 'true';
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      el.style.setProperty('--brx', ((px - 0.5) * 6).toFixed(2) + 'deg');
      el.style.setProperty('--bry', ((0.5 - py) * 6).toFixed(2) + 'deg');
      el.style.setProperty('--bmx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--bmy', (py * 100).toFixed(1) + '%');
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--brx', '0deg');
      el.style.setProperty('--bry', '0deg');
    });
  });
}

// ---------------- Intro splash (home page only, once per session) ----------------
function scrambleText(el, finalText, duration) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ•ЁЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЯЧСМИТЬБЮ';
  const len = finalText.length;
  const startTime = performance.now();
  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const revealCount = Math.floor(progress * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      if (finalText[i] === ' ') { out += ' '; continue; }
      if (i < revealCount) {
        out += finalText[i];
      } else {
        out += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = out;
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = finalText;
    }
  }
  requestAnimationFrame(frame);
}

function setupIntroSplash() {
  const intro = document.getElementById('aria-intro');
  if (!intro) return;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadySeen = sessionStorage.getItem('ariaIntroSeen') === '1';

  if (reduced || alreadySeen) {
    intro.remove();
    return;
  }

  document.body.classList.add('aria-intro-lock');

  const TOTAL_MS = 7000;
  const subEl = intro.querySelector('#aria-intro-sub');
  if (subEl) {
    setTimeout(() => scrambleText(subEl, subEl.dataset.full || '', 900), 2200);
  }

  let stopped = false;
  let autoTimer;

  function finish() {
    if (stopped) return;
    stopped = true;
    clearTimeout(autoTimer);
    intro.classList.add('aria-intro--exit-letters');
    setTimeout(() => {
      intro.classList.add('aria-intro--exit');
      document.body.classList.remove('aria-intro-lock');
      sessionStorage.setItem('ariaIntroSeen', '1');
      setTimeout(() => {
        intro.classList.add('aria-intro--gone');
        intro.remove();
      }, 800);
    }, 480);
  }

  intro.addEventListener('click', finish);
  autoTimer = setTimeout(finish, TOTAL_MS);
}

// ---------------- Image blur-up load-in ----------------

// ---------------- Image blur-up load-in ----------------
function setupImageLoadIn() {
  const mark = (img) => {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('loaded'), { once: true });
    }
  };
  document.querySelectorAll('img.item-img, img.product-image, .mosaic-tile img, .flip-card-front img').forEach(mark);
}
// Re-run whenever new product markup is injected (small, cheap, safe to call often)
const _origRenderCategoryRows = renderCategoryRows;
renderCategoryRows = function () { _origRenderCategoryRows(); setupImageLoadIn(); };
const _origRenderShopTheLook = renderShopTheLook;
renderShopTheLook = function () { _origRenderShopTheLook(); setupImageLoadIn(); };
const _origRenderFlipDrop = renderFlipDrop;
renderFlipDrop = function () { _origRenderFlipDrop(); setupImageLoadIn(); };
const _origRenderProductPage = renderProductPage;
renderProductPage = function () { _origRenderProductPage(); setupImageLoadIn(); };

// ---------------- Ripple burst on primary buttons ----------------
function setupRipples() {
  document.querySelectorAll('.btn-primary').forEach(el => {
    el.classList.add('aria-rippleable');
    if (el.dataset.rippleBound) return;
    el.dataset.rippleBound = 'true';
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const ripple = document.createElement('span');
      ripple.className = 'aria-ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
}

// ---------------- Back-to-top floating button ----------------
// ---------------- Quick View modal ----------------
function ensureQuickViewModal() {
  let modal = document.getElementById('aria-quickview');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'aria-quickview';
  modal.className = 'quickview-overlay';
  modal.innerHTML = '<div class="quickview-panel"><button type="button" class="quickview-close" aria-label="' + t('close_quickview_label') + '">&times;</button><div class="quickview-body"></div></div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('quickview-close')) closeQuickView();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeQuickView();
  });
  return modal;
}

function openQuickView(id, evt) {
  if (evt) { evt.preventDefault(); evt.stopPropagation(); }
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const modal = ensureQuickViewModal();
  const body = modal.querySelector('.quickview-body');
  const priceHTML = p.originalPrice
    ? '<span class="price-strike">' + formatPrice(p.originalPrice) + '</span> ' + formatPrice(p.price)
    : formatPrice(p.price);
  body.innerHTML =
    '<div class="quickview-img-wrap"><img src="' + p.img + '" alt="' + translateProductName(p) + '"></div>' +
    '<div class="quickview-info">' +
      '<p class="product-category">' + categoryLabel(p.category) + '</p>' +
      '<h2>' + translateProductName(p) + '</h2>' +
      '<p class="product-price">' + priceHTML + '</p>' +
      '<p class="product-desc">' + categoryBlurb(p.category) + '</p>' +
      '<button type="button" class="btn-primary" onclick="addToCartUI(\'' + p.id + '\', event); closeQuickView();">' + t('add_to_cart_btn') + '</button>' +
      '<a href="product.html?id=' + p.id + '" class="back-link">Бүтэн дэлгэрэнгүйг үзэх &rarr;</a>' +
    '</div>';
  modal.classList.add('open');
  document.body.classList.add('quickview-lock');
}

function closeQuickView() {
  const modal = document.getElementById('aria-quickview');
  if (modal) modal.classList.remove('open');
  document.body.classList.remove('quickview-lock');
}

// ---------------- Spin-to-win discount wheel ----------------
const SPIN_PRIZES = [
  { label: '10% ХЯМДРАЛ', code: 'ARIA10' },
  { label: 'ДАХИН ОРОЛД', code: null },
  { label: '15% ХЯМДРАЛ', code: 'ARIA15' },
  { label: 'ҮНЭГҮЙ ХҮРГЭЛТ', code: 'ARIASHIP' },
  { label: '5% ХЯМДРАЛ', code: 'ARIA5' },
  { label: 'ДАХИН ОРОЛД', code: null },
  { label: '20% ХЯМДРАЛ', code: 'ARIA20' },
  { label: '10% ХЯМДРАЛ', code: 'ARIA10' }
];

function setupSpinWheel() {
  if (!document.querySelector('.hero')) return; // homepage only
  if (sessionStorage.getItem('ariaSpinSeen') === '1') return;

  const modal = document.createElement('div');
  modal.className = 'spin-overlay';
  const segAngle = 360 / SPIN_PRIZES.length;
  const segments = SPIN_PRIZES.map((prize, i) => {
    const hue = i % 2 === 0 ? 'rgba(212,255,61,0.9)' : 'rgba(212,255,61,0.55)';
    return '<div class="spin-segment" style="transform: rotate(' + (i * segAngle) + 'deg); background:' + hue + ';"><span>' + prize.label + '</span></div>';
  }).join('');

  modal.innerHTML =
    '<div class="spin-panel">' +
      '<button type="button" class="quickview-close spin-close" aria-label="Close">&times;</button>' +
      '<h2>Эргүүлж хожил ав</h2>' +
      '<p>Нэг үнэгүй эргэлт, нэг бодит хямдралын код.</p>' +
      '<div class="spin-wheel-wrap">' +
        '<div class="spin-pointer"></div>' +
        '<div class="spin-wheel" id="spin-wheel">' + segments + '</div>' +
      '</div>' +
      '<button type="button" class="btn-primary" id="spin-btn">Хүрдийг эргүүл</button>' +
      '<p class="spin-result" id="spin-result"></p>' +
    '</div>';
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('open'));

  function close() {
    modal.classList.remove('open');
    sessionStorage.setItem('ariaSpinSeen', '1');
    setTimeout(() => modal.remove(), 400);
  }
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('spin-close')) close();
  });

  const btn = modal.querySelector('#spin-btn');
  const wheel = modal.querySelector('#spin-wheel');
  const result = modal.querySelector('#spin-result');
  btn.addEventListener('click', () => {
    btn.disabled = true;
    const winIndex = Math.floor(Math.random() * SPIN_PRIZES.length);
    const targetSegmentCenter = winIndex * segAngle + segAngle / 2;
    const spins = 5;
    const finalRotation = spins * 360 + (360 - targetSegmentCenter);
    wheel.style.transform = 'rotate(' + finalRotation + 'deg)';
    setTimeout(() => {
      const prize = SPIN_PRIZES[winIndex];
      if (prize.code) {
        result.innerHTML = 'Та <strong>' + prize.label + '</strong> хожлоо — код: <strong>' + prize.code + '</strong>';
        const rect = btn.getBoundingClientRect();
        spawnConfetti(rect.left + rect.width / 2, rect.top);
      } else {
        result.textContent = 'Бага зэрэг дутлаа — дараагийн удаа амжилт хүсье.';
      }
      btn.textContent = 'Дууссан';
      btn.addEventListener('click', close, { once: true });
      btn.disabled = false;
    }, 4200);
  });
}

function setupBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'aria-to-top';
  btn.setAttribute('aria-label', 'Дээш буцах');
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btn);
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
}

// ---------------- Profile ----------------
function getProfile() {
  try {
    return JSON.parse(localStorage.getItem('ariaProfile') || 'null');
  } catch (e) {
    return null;
  }
}

function saveProfile(profile) {
  localStorage.setItem('ariaProfile', JSON.stringify(profile));
  updateSigninLink();
}

function clearProfile() {
  localStorage.removeItem('ariaProfile');
  updateSigninLink();
}

function initials(name) {
  if (!name) return '?';
  return name.trim().split(/\\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

function updateSigninLink() {
  const link = document.getElementById('signin-link');
  if (!link) return;
  const profile = getProfile();
  if (profile) {
    link.href = 'profile.html';
    link.innerHTML = profile.avatar
      ? '<img src="' + profile.avatar + '" class="signin-avatar" alt="">' + '<span class="signin-name">' + (profile.name || 'Профайл').split(' ')[0] + '</span>'
      : '<span class="signin-avatar signin-avatar-fallback">' + initials(profile.name) + '</span>' + '<span class="signin-name">' + (profile.name || 'Профайл').split(' ')[0] + '</span>';
  } else {
    link.href = 'signin.html';
    link.textContent = t('nav_signin');
  }
}

function setupProfileCreateForm() {
  const form = document.getElementById('profile-form');
  if (!form) return;
  const existing = getProfile();
  if (existing) {
    window.location.href = 'profile.html';
    return;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('profile-name-input').value.trim();
    const email = document.getElementById('profile-email-input').value.trim();
    if (!name || !email) return;
    saveProfile({ name: name, email: email, avatar: null });
    window.location.href = 'profile.html';
  });
}

function setupProfilePage() {
  const editForm = document.getElementById('profile-edit-form');
  if (!editForm) return;
  const profile = getProfile();
  if (!profile) {
    window.location.href = 'signin.html';
    return;
  }

  const nameInput = document.getElementById('profile-edit-name');
  const emailInput = document.getElementById('profile-edit-email');
  const avatarImg = document.getElementById('profile-avatar-img');
  const avatarFallback = document.getElementById('profile-avatar-fallback');
  const avatarUpload = document.getElementById('profile-avatar-upload');
  const logoutBtn = document.getElementById('profile-logout');

  function paintAvatar() {
    const p = getProfile();
    if (p.avatar) {
      avatarImg.src = p.avatar;
      avatarImg.style.display = 'block';
      avatarFallback.style.display = 'none';
    } else {
      avatarImg.style.display = 'none';
      avatarFallback.style.display = 'flex';
      avatarFallback.textContent = initials(p.name);
    }
  }

  nameInput.value = profile.name || '';
  emailInput.value = profile.email || '';
  paintAvatar();

  editForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const current = getProfile() || {};
    current.name = nameInput.value.trim();
    current.email = emailInput.value.trim();
    saveProfile(current);
    paintAvatar();
    showToast(t('profile_updated_toast'));
  });

  avatarUpload.addEventListener('change', function () {
    const file = this.files && this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const current = getProfile() || {};
      current.avatar = ev.target.result;
      saveProfile(current);
      paintAvatar();
    };
    reader.readAsDataURL(file);
  });

  logoutBtn.addEventListener('click', function () {
    clearProfile();
    window.location.href = 'index.html';
  });
}

document.addEventListener('DOMContentLoaded', function () {
  applyLanguage();
  setupLangSwitch();
  setupCurrencySwitch();
  setupThemeSwitch();
  setupIntroSplash();
  injectMarquee();
  renderCategoryRows();
  renderShopTheLook();
  renderFlipDrop();
  renderProductPage();
  renderFootwearRow();
  renderRecentlyViewedRow();
  updateCartBadge();
  renderCart();
  renderCheckout();
  updateWishlistBadge();
  renderWishlistPage();
  updateSigninLink();
  setupProfileCreateForm();
  setupProfilePage();
  setupHeroVideo();
  setupHeroParallax();
  setupMagneticButtons();
  setupBannerTilt();
  setupSpinWheel();

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSearchResults(this.value);
    });
  }

  observeReveals();
  setupImageLoadIn();
  setupRipples();
  setupBackToTop();
  setupUiSounds();
  setTimeout(function () {
    setupMagneticButtons(); // catch buttons rendered after initial paint
    setupRipples();
  }, 400);
});
