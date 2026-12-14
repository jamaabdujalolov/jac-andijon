/* =========================================================
   EHTIYOT QISMLAR (ZAPCHASTLAR)
   ---------------------------------------------------------
   Sahifa: parts/parts.html — hamma narsa shu fayldan chiziladi.
   Yangi zapchast = PARTS ga bitta yozuv qo'shish.

   id:       lotin harflarida, takrorlanmas (masalan "m4-oil-filter")
   name:     to'rt tilda { uz, ru, en, zh } (bo'lmagan til o'rniga uz chiqadi)
   sku:      artikul / katalog raqami (matn) yoki null — sahifada "—"
   category: PART_CATEGORIES dagi kalit
   models:   mos modellar — CARS dagi id lar: ["m3", "m4", ...]
             Bo'sh [] — "Mos modelni menejerdan so'rang"
   price:    so'mda raqam (masalan 185000) yoki null — "Narxni so'rang"
   inStock:  true — "Omborda bor", false — "Buyurtma asosida", null — ko'rsatilmaydi
   image:    "assets/parts/<id>.webp" yoki "" — turkum belgisi (ikonka) chiqadi

   DIQQAT: narx, artikul va mos modellarni o'ylab topmang —
   bilmasangiz null / [] qoldiring.
   ========================================================= */

/* Turkumlar: kalit → I18N dagi "partcat.<kalit>" matni va belgi */
const PART_CATEGORIES = ["filters", "brakes", "engine", "suspension", "electric", "body", "oils"];

/* NAMUNA yozuvlar — haqiqiy ro'yxat kelganda almashtiriladi */
const PARTS = [
  {
    id: "sample-oil-filter",
    name: { uz: "Moy filtri", ru: "Масляный фильтр", en: "Oil filter", zh: "机油滤清器" },
    sku: null,
    category: "filters",
    models: [],
    price: null,
    inStock: null,
    image: ""
  },
  {
    id: "sample-air-filter",
    name: { uz: "Havo filtri", ru: "Воздушный фильтр", en: "Air filter", zh: "空气滤清器" },
    sku: null,
    category: "filters",
    models: [],
    price: null,
    inStock: null,
    image: ""
  },
  {
    id: "sample-brake-pads",
    name: { uz: "Old tormoz kolodkalari", ru: "Передние тормозные колодки", en: "Front brake pads", zh: "前刹车片" },
    sku: null,
    category: "brakes",
    models: [],
    price: null,
    inStock: null,
    image: ""
  }
];
