# JAC MOTORS Andijon — sayt qoidalari

## Loyiha nima
JAC MOTORS Andijon filiali uchun sayt. Mijozlar: Andijon va viloyatdagi avtomobil xaridorlari (oilalar, tadbirkorlar).
Maqsadlar: test drayvga chaqirish, narxlarni ko'rsatish, to'lov turlarini tushuntirish, buyurtma olish, modellar bilan tanishtirish.
Sotuvdagi modellar: M3, M3 VAN, M4, SUNRAY, SUNRAY VAN, T8, T9, RF8, JS8.

## Uslub
- Ranglar: logotipdagi och ko'k `#00B4DC` va oq, fon uchun to'q ko'k `#0A1A26`. Yangi rang qo'shma.
- Kunduzgi/tungi rejim: `<html data-theme="light|dark">`. Ranglarni to'g'ridan-to'g'ri yozma — `site.css` o'zgaruvchilaridan foydalan (`--surface`, `--ink`, `--text`, `--muted`, `--line`, `--bg`, `--visual`); tungi qiymatlar `html[data-theme="dark"]` blokida.
- Logotiplar: `assets/logo-blue.webp` (oq fonda), `assets/logo-white.webp` (to'q fonda).
- Til: o'zbekcha (lotin), sodda va samimiy ohang, "siz" bilan murojaat. Mubolag'a va tekshirilmagan da'vo yozma.
- Oddiylik: har bo'limda bitta asosiy harakat (test drayv / buyurtma). Ortiqcha bezak yo'q.
- Telefon ko'rinishi doim ishlashi shart.

## Ma'lumotlar (aniqlikka e'tibor)
- Naqd/o'tkazma narxi (`price`) va muddatli to'lov narxi (`installmentPrice`) FARQ QILADI — aralashtirma.
- Muddatli to'lov: Kapitalbank jadvali, `INSTALLMENT.rates` (yillik %, annuitet). Summalar bank rasmlari bilan mos bo'lishi kerak.
- Narx, foiz, texnik ma'lumotni o'ylab topma: bilmasang "—" qo'y va foydalanuvchidan so'ra.
- Avtomobil rasmlari: `assets/cars/<id>.webp` (fonsiz). Asl nusxalar `assets/cars-original/`. Galereya: `assets/cars/<id>/gallery/1.webp, 2.webp…` (har modelga papka bor) va `gallery: [...]` ga yoziladi.
- Texnik ma'lumot (`specs`) noma'lum bo'lsa `null` qoldiriladi — sahifada "—" chiqadi.

## Fayl tuzilmasi
- `index.html` — bosh sahifa (bo'limlar + `INSTALLMENT`, `HERO_SLIDES`, `FEATURES`, `NEWS` va ularning JS'i).
- `models/model.html?m=<slug>` — BITTA umumiy model sahifasi shabloni. Har model uchun alohida HTML yaratilmaydi: yangi model = `data/models.js` dagi yozuv (`page: true`, `specSet`, `specs`, `gallery`). Noma'lum slug → "Model topilmadi".
- Ikonkali kartalar: `specSet` (passenger / van / pickup / crossover), to'plamlar `assets/model-page.js` dagi `SPEC_SETS`. Qiymati `null` karta ko'rsatilmaydi.
- `news/news.html?n=<slug>` — BITTA umumiy yangilik sahifasi; ma'lumot `data/news.js` dagi `NEWS` (slug, date, title, image, text, gallery). Bosh sahifadagi kartalar ham shundan oladi. Noma'lum slug → "Yangilik topilmadi". Sahifa kodi: `assets/news-page.js`.
- `parts/parts.html` — ehtiyot qismlar sahifasi (qidiruv, model va turkum filtri, buyurtma formasi → amoCRM). Ma'lumot `data/parts.js` dagi `PARTS` va `PART_CATEGORIES`; narx/artikul noma'lum bo'lsa `null`. Rasm: `assets/parts/<id>.webp`, bo'lmasa turkum belgisi. Sahifa kodi: `assets/parts-page.js`.
- `assets/site.css` — barcha uslublar.
- `assets/i18n.js` — tillar (uz/ru/en/zh) va `I18N` lug'ati, `t()`, `L()`. Yangi matn 4 tilda kalit sifatida qo'shiladi.
- `data/models.js` — `CARS` (narx, `slug`, `page`, `specs`, `gallery`). Bitta joy: kartalar ham, model sahifasi ham shundan oladi.
- `assets/common.js` — `CONFIG`, header/footer, yordamchilar, `sendLead` / `submitLead` (ariza → `/api/lead`), `HONEYPOT`. Footer'dagi "Manzil" ustuni (manzil, mo'ljal, kichik xarita) `CONFIG.address / landmark / mapQuery / mapUrl` dan olinadi; `address` bo'sh bo'lsa ustun chiqmaydi.
- `assets/model-page.js` — model sahifasini chizadi.
- Yuklanish tartibi: `i18n.js` → `models.js` → `news.js` (bosh sahifa va yangilik sahifasida) / `parts.js` (zapchast sahifasida) → `common.js` → sahifa skripti.

## Texnik chegaralar
- Oddiy HTML/CSS/JS + `assets/` papka. Framework, build, npm yo'q.
- Tashqi kutubxona ishlatma (faqat Google Fonts — Montserrat).
- Matn/narxni HTML ichiga qattiq yozma: ma'lumot `data/models.js` / `CONFIG`, matn `I18N` da.
- Sayt: Hetzner serveri (Caddy), `/var/www/jac` GitHub `main` dan har 5 daqiqada o'zi yangilanadi. Batafsil: `server/README.md`.
- Arizalar: barcha formalar `submitLead` → `/api/lead` → `server/lead.py` (Python, faqat standart kutubxona) → amoCRM (sdelka + kontakt + izoh, teg `sayt`). Menejer uchun matn doim o'zbekcha. Har ariza avval serverdagi zaxira fayliga yoziladi. Har formada ism + to'g'ri telefon majburiy va `HONEYPOT` maydoni bor.
- `server/` papkasi saytda ochilmaydi. `lead.py` o'zgarsa, serverda `/opt/jac-lead/` ga nusxalab `jac-lead` xizmatini qayta ishga tushirish kerak.
- Parol, token, API kalit yoki bot tokenini hech qachon repo fayliga yozma. amoCRM tokeni faqat serverdagi `/etc/jac-lead.env` da.
- Tekshirish: `.claude/launch.json` dagi "site" lokal serveri orqali (preview `data:` rejimida rasmlar yuklanmaydi).
- Kesh: HTML dagi CSS/JS havolalarida `?v=YYYYMMDD` bor. CSS yoki JS o'zgarsa, 4 ta sahifada (index, models/model, news/news, parts/parts) versiyani yangila — aks holda telefonlar eski faylni ko'rsatadi.

## Ish tartibi
1. Katta o'zgarishdan oldin qisqa reja ko'rsat va tasdiq kut. Kichik tuzatishni darhol qil.
2. Kichik qadamlar bilan ishla: bitta bo'lim — bitta o'zgarish.
3. Har o'zgarishdan keyin brauzerda kompyuter va telefon o'lchamida tekshir.
4. Javoblarni o'zbekcha, qisqa yoz: nima o'zgardi, nima tekshirildi, nima qoldi.
