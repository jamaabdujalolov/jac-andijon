/* =========================================================
   UMUMIY KOD — bosh sahifa va model sahifalari uchun
   ---------------------------------------------------------
   Ulanish tartibi (har bir sahifada):
     assets/i18n.js → data/models.js → data/news.js | data/parts.js → assets/common.js → sahifa kodi
   <body data-page="home|model|news|parts" data-base="" | "../">
     data-base — sahifadan sayt ildiziga yo'l (models/ ichida "../").
   ========================================================= */

/* =========================================================
   SOZLAMALAR — kontaktlar
   ========================================================= */
const CONFIG = {
  phone: "+998742007070",
  phoneText: "+998 74 200 70 70",
  telegramChannel: "jacmotors_andijon",
  instagram: "https://www.instagram.com/jacmotors_andijon/",
  youtube: "https://www.youtube.com/@Jacmotorsandijon/videos",
  // Salon manzili (footer'dagi "Manzil" ustuni). address va mapQuery ikkalasi bo'sh bo'lsa ustun ko'rsatilmaydi.
  // Matn yoki to'rt tilda { uz, ru, en, zh }. O'ylab topmang — aniq ma'lumotni yozing.
  address: null,       // masalan "Andijon sh., ... ko'chasi, 1-uy"
  landmark: null,      // mo'ljal, masalan "... yonida"
  mapQuery: "40.752410,72.292018",      // xaritadagi nuqta: "40.7821,72.3442" (kenglik,uzunlik) yoki manzil matni
  mapUrl: "https://maps.google.com/maps?q=40.752410,72.292018&ll=40.752410,72.292018&z=16",      // bosilganda ochiladigan havola (Yandex/Google "Ulashish" havolasi)
  // Kalkulyator boshlang'ich qiymatlari (taxminiy, o'zgartiring)
  creditRate: 24,      // avtokredit yillik foizi, %
};

const PAGE = document.body.dataset.page || "home";
const BASE = document.body.dataset.base || "";
/* Sayt ildiziga nisbatan yo'l (rasmlar, sahifalar) */
const asset = p => /^(https?:|data:|\/)/.test(p) ? p : BASE + p;
/* Bosh sahifadagi bo'limga havola */
/* (manzilda "index.html" ko'rinmasin: jacandijon.uz/#models) */
const homeLink = hash => PAGE === "home" ? hash : (BASE || "./") + (hash === "#home" ? "" : hash);
/* Modelning batafsil sahifasi */
const modelUrl = car => BASE + "models/model.html?m=" + encodeURIComponent(car.slug);
/* Yangilik sahifasi (data/news.js) */
const newsUrl = n => BASE + "news/news.html?n=" + encodeURIComponent(n.slug);
/* Ehtiyot qismlar sahifasi (data/parts.js) */
const partsUrl = () => BASE + "parts/parts.html";
/* Yangilik kartasi — bosh sahifada va yangilik sahifasidagi "Boshqa yangiliklar"da */
const newsCard = n => `
  <a class="news-card reveal" href="${newsUrl(n)}">
    <div class="news-img"><img src="${asset(n.image)}" alt="" loading="lazy"></div>
    <div class="news-body">
      ${isEmpty(n.date) ? "" : `<time>${n.date}</time>`}
      <h3>${L(n.title)}</h3>
      ${n.excerpt ? `<p>${L(n.excerpt)}</p>` : ""}
    </div>
  </a>`;

/* =========================================================
   YORDAMCHI FUNKSIYALAR
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const num = n => Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ");
const fmt = n => num(n) + " " + t("cur");
/* Karta narxi: asosiy narx sifatida muddatli to'lov narxi (installmentPrice).
   Naqd narx (price) ma'lumotda saqlanadi, kartada ko'rsatilmaydi. */
const priceHTML = car => car.installmentPrice
  ? `<small>${t("price.label")}${car.trim ? ` · ${t("price.trim", { t: t("trim." + car.trim) })}` : ""}</small><b>${fmt(car.installmentPrice)}</b>`
  : `<small>${t("price.label")}</small><b class="ask">${t("price.ask")}</b>`;
/* Bo'sh qiymat (null, "", "—") */
const isEmpty = v => v === null || v === undefined || v === "" || v === "—";
/* Texnik qiymatni tarjima qilish (kuzov va yoqilg'i — kalit, { uz, ru, ... } — tarjima, qolgani — matn) */
const specVal = (k, v) => isEmpty(v) ? "—"
  : k === "body" ? t("body." + v)
  : k === "fuel" ? t("val." + v)
  : L(v);

/* Sahifadagi data-i18n matnlarini joylash */
function applyI18n() {
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  if (PAGE === "home") {
    document.title = t("meta.title");
    const md = $('meta[name="description"]');
    if (md) md.content = t("meta.desc");
  }
  $$("#langSwitch [data-lang]").forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on);
  });
}

/* Avtomobil siluetlari (haqiqiy rasm bo'lmasa) */
const SHAPES = {
  suv:    { body: "M28 128 V100 Q28 86 44 83 L120 74 L160 40 Q168 34 182 34 H292 Q306 34 316 46 L342 76 L380 84 Q394 88 394 102 V128 Z",
            win: ["M168 48 L138 74 H246 V48 Z", "M256 48 V74 H330 L310 52 Q306 48 298 48 Z"], wheels: [104, 318] },
  mpv:    { body: "M26 128 V100 Q26 88 40 84 L96 76 L140 36 Q148 28 162 28 H340 Q366 28 378 52 L392 84 Q396 92 396 102 V128 Z",
            win: ["M150 42 L118 76 H220 V42 Z", "M230 42 V76 H300 V42 Z", "M310 42 V76 H378 L368 54 Q362 42 350 42 Z"], wheels: [100, 330] },
  pickup: { body: "M22 128 V102 Q22 90 38 88 L108 80 L144 44 Q150 38 162 38 H240 Q250 38 252 48 L254 84 H390 Q398 84 398 92 V128 Z",
            win: ["M156 50 L128 80 H190 V50 Z", "M198 50 V80 H244 V54 Q244 50 240 50 Z"], wheels: [100, 330] },
  van:    { body: "M24 128 V96 Q24 84 36 80 L70 72 L104 30 Q110 22 124 22 H382 Q396 22 396 36 V128 Z",
            win: ["M112 36 L84 70 H150 V36 Z", "M160 36 H214 V68 H160 Z", "M222 36 H276 V68 H222 Z", "M284 36 H338 V68 H284 Z", "M346 36 H384 V68 H346 Z"], wheels: [96, 330] },
  cargo:  { body: "M24 128 V96 Q24 84 36 80 L70 72 L104 30 Q110 22 124 22 H382 Q396 22 396 36 V128 Z",
            win: ["M112 36 L84 70 H150 V36 Z"], wheels: [96, 330], cargo: true }
};
function carSVG(type, uid, color = "#00B4DC") {
  const s = SHAPES[type] || SHAPES.suv;
  const id = "g" + uid;
  return `<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e9f1f5"/><stop offset="1" stop-color="#b9c8d2"/>
      </linearGradient>
    </defs>
    <ellipse cx="212" cy="156" rx="190" ry="9" fill="#0A1A26" opacity=".18"/>
    <path d="${s.body}" fill="url(#${id})" stroke="#9fb2bf" stroke-width="1.5"/>
    ${s.win.map(w => `<path d="${w}" fill="#1c2f3d" opacity=".9"/>`).join("")}
    <path d="M30 112 H392" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    ${s.cargo ? `<text x="270" y="102" text-anchor="middle" font-family="Montserrat,Arial" font-weight="800" font-size="22" fill="${color}" letter-spacing="4">JAC</text>` : ""}
    <rect x="26" y="94" width="18" height="7" rx="3" fill="${color}"/>
    ${s.wheels.map(x => `<circle cx="${x}" cy="130" r="25" fill="#111b22"/><circle cx="${x}" cy="130" r="12" fill="#c9d5dc"/><circle cx="${x}" cy="130" r="4" fill="#111b22"/>`).join("")}
  </svg>`;
}
const carVisual = (car, uid) => car.image
  ? `<img class="car-img" src="${asset(car.image)}" alt="${car.name}" loading="lazy">`
  : carSVG(car.type, uid);

/* =========================================================
   HEADER, FOOTER, TUGMALAR — har bir sahifada bir xil
   ========================================================= */
const SVG_PHONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`;
const SVG_TG = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.8 15.3l-.4 5.3c.6 0 .8-.2 1.1-.5l2.6-2.5 5.4 4c1 .5 1.7.3 2-.9l3.6-17c.3-1.5-.6-2.1-1.6-1.7L1.4 9.9c-1.4.6-1.4 1.4-.2 1.7l5.4 1.7L19 5.5c.6-.4 1.1-.2.7.2z"/></svg>`;
const SVG_IG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
const SVG_YT = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>`;

/* Footer'dagi model havolasi */
function modelLink(car) {
  if (car.page) return `<a href="${modelUrl(car)}">${car.name}</a>`;
  if (PAGE === "home") return `<a href="#models" data-open="${car.id}">${car.name}</a>`;
  return `<a href="${homeLink("#models")}">${car.name}</a>`;
}
/* Test drayv tugmasi: bosh sahifada formaga, model sahifasida sahifadagi formaga */
const testAttrs = () => PAGE === "home" ? `href="#booking" data-booking="test"`
  : PAGE === "model" ? `href="#lead"` : `href="${homeLink("#booking")}"`;

/* Header'dagi "Modellar" ochiluvchi menyusi — bosh sahifadagi filtr turlari bo'yicha */
const MENU_GROUPS = ["passenger", "commercial", "pickup"];
function modelsMenu() {
  const chevron = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  const groups = MENU_GROUPS.map(cat => {
    const cars = CARS.filter(c => c.category === cat);
    if (!cars.length) return "";
    return `<div class="dd-group">${t("filter." + cat)}</div>` + cars.map(c => `
      <a class="dd-item" href="${c.page ? modelUrl(c) : homeLink("#models")}">
        <b>${c.name}</b><small>${L(c.tagline)}</small>
      </a>`).join("");
  }).join("");
  return `
  <div class="nav-dd" id="navModels">
    <a href="${homeLink("#models")}" class="nav-dd-toggle" aria-haspopup="true" aria-expanded="false"><span data-i18n="nav.models"></span>${chevron}</a>
    <div class="dd-menu">
      <div class="dd-box">
        ${groups}
        <a class="dd-all" href="${homeLink("#models")}">${t("nav.allModels", { n: CARS.length })} ›</a>
      </div>
    </div>
  </div>`;
}

const hasLocation = () => !isEmpty(L(CONFIG.address)) || !isEmpty(CONFIG.mapQuery);
/* Footer'dagi "Manzil" ustuni: manzil, mo'ljal va kichik xarita (manzil ham, xarita nuqtasi ham bo'lmasa — yo'q) */
const SVG_PIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
const SVG_FLAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>`;
function locationColumn() {
  if (!hasLocation()) return "";
  const q = CONFIG.mapQuery || L(CONFIG.address);
  const href = CONFIG.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  return `
      <div class="f-loc-col">
        <h5 data-i18n="footer.address"></h5>
        <ul>
          ${isEmpty(L(CONFIG.address)) ? "" : `<li class="f-loc-li">${SVG_PIN}<span>${L(CONFIG.address)}</span></li>`}
          ${isEmpty(L(CONFIG.landmark)) ? "" : `<li class="f-loc-li">${SVG_FLAG}<span><span data-i18n="footer.landmark"></span>: ${L(CONFIG.landmark)}</span></li>`}
        </ul>
        <a class="f-map" href="${href}" target="_blank" rel="noopener" data-i18n-aria="footer.openMap">
          <iframe src="https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed" loading="lazy" tabindex="-1" aria-hidden="true" title=""></iframe>
        </a>
      </div>`;
}

function renderChrome() {
  $("#header").innerHTML = `
  <div class="container">
    <a href="${homeLink("#home")}" class="logo" aria-label="JAC MOTORS Andijon">
      <img src="${asset("assets/logo-white.webp")}" alt="JAC" class="logo-white">
      <img src="${asset("assets/logo-blue.webp")}" alt="JAC" class="logo-blue">
      <span>ANDIJON</span>
    </a>
    <nav class="nav" id="nav">
      ${modelsMenu()}
      <a href="${homeLink("#payment")}" data-i18n="nav.payment"></a>
      <a href="${partsUrl()}" data-i18n="nav.parts"${PAGE === "parts" ? ' aria-current="page"' : ""}></a>
      <a href="${homeLink("#news")}" data-i18n="news.eyebrow"></a>
      <a href="${homeLink("#booking")}" data-i18n="nav.test"></a>
    </nav>
    <div class="header-right">
      <button type="button" class="lang-btn" id="langBtn" aria-haspopup="dialog" data-i18n-aria="lang.title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>${LANG === "zh" ? "中文" : LANG.toUpperCase()}</span>
      </button>
      <button type="button" class="theme-toggle" id="themeToggle">
        <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a href="tel:${CONFIG.phone}" class="header-phone" data-i18n-aria="aria.call">${SVG_PHONE.replace("<svg", '<svg width="20" height="20"')}<span>${CONFIG.phoneText}</span></a>
      <button class="burger" id="burger" data-i18n-aria="aria.menu"><span></span></button>
    </div>
  </div>`;

  // Til tanlash oynasi
  const check = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>`;
  document.body.insertAdjacentHTML("beforeend", `
  <div class="lang-modal" id="langModal" role="dialog" aria-modal="true" aria-labelledby="langTitle" hidden>
    <div class="lang-box">
      <div class="lang-top">
        <button type="button" class="lang-close" data-lang-close data-i18n-aria="aria.close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <h3 id="langTitle" data-i18n="lang.title"></h3>
      <div class="lang-list" id="langSwitch">
        ${LANGS.map(l => `<button type="button" class="lang-opt" data-lang="${l}" lang="${l === "zh" ? "zh-CN" : l}"><span>${LANG_NAMES[l]}</span>${check}</button>`).join("")}
      </div>
    </div>
  </div>`);

  $("#contacts").innerHTML = `
  <div class="container">
    <div class="footer-grid${hasLocation() ? " has-loc" : ""}">
      <div>
        <img src="${asset("assets/logo-white.webp")}" alt="JAC">
        <p style="font-size:14px;max-width:300px" data-i18n="footer.about"></p>
        <div class="socials">
          <a href="${CONFIG.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${SVG_IG}</a>
          <a href="https://t.me/${CONFIG.telegramChannel}" target="_blank" rel="noopener" aria-label="Telegram">${SVG_TG}</a>
          <a href="${CONFIG.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${SVG_YT}</a>
        </div>
      </div>
      <div>
        <h5 data-i18n="nav.models"></h5>
        <ul>${CARS.map(c => `<li>${modelLink(c)}</li>`).join("")}</ul>
      </div>
      <div>
        <h5 data-i18n="footer.sections"></h5>
        <ul>
          <li><a href="${homeLink("#models")}" data-i18n="footer.l1"></a></li>
          <li><a href="${homeLink("#payment")}" data-i18n="nav.payment"></a></li>
          <li><a href="${partsUrl()}" data-i18n="nav.parts"></a></li>
          <li><a ${testAttrs()} data-i18n="nav.test"></a></li>
          <li><a href="${homeLink("#booking")}" ${PAGE === "home" ? 'data-booking="order"' : ""} data-i18n="btn.order"></a></li>
        </ul>
      </div>
      <div>
        <h5 data-i18n="nav.contacts"></h5>
        <ul>
          <li><a href="tel:${CONFIG.phone}">${CONFIG.phoneText}</a></li>
          <li><a href="https://t.me/${CONFIG.telegramChannel}" target="_blank" rel="noopener" data-i18n="footer.channel"></a></li>
          <li><a href="${CONFIG.instagram}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="${CONFIG.youtube}" target="_blank" rel="noopener">YouTube</a></li>
        </ul>
      </div>
      ${locationColumn()}
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} <span data-i18n="footer.rights"></span></span>
      <span data-i18n="footer.disc"></span>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", `
  <div class="toast" id="toast"></div>
  <div class="floating">
    <a href="tel:${CONFIG.phone}" class="f-call" data-i18n-aria="aria.call">${SVG_PHONE}</a>
  </div>`);
}

/* =========================================================
   TOAST
   ========================================================= */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 4500);
}

/* =========================================================
   ARIZANI YUBORISH
   ---------------------------------------------------------
   Ariza serverga (/api/lead → server/lead.py) yuboriladi,
   server uni amoCRM'ga sdelka + kontakt qilib qo'shadi.
   Menejer uchun matn har doim O'ZBEKCHA, mijoz tanlagan til
   alohida qatorda ko'rsatiladi.
   ========================================================= */
const LEAD_URL = "/api/lead";
const TYPE_TITLES = { lead: "Ariza", test: "Test drayv", order: "Buyurtma", credit: "Kredit bo'yicha maslahat", contact: "Ariza (model sahifasidan)", part: "Ehtiyot qism so'rovi" };
/* Serverga yuboradi; true — qabul qilindi, false — xato (tarmoq, server) */
async function sendLead(data) {
  const type = TYPE_TITLES[data.type] ? data.type : "lead";
  const lines = [];
  if (data.name) lines.push(`Ism: ${data.name}`);
  if (data.surname) lines.push(`Familiya: ${data.surname}`);
  if (data.phone) lines.push(`Telefon: ${data.phone}`);
  if (data.part) lines.push(`Ehtiyot qism: ${data.part}`);
  if (data.sku) lines.push(`Artikul: ${data.sku}`);
  if (data.model) lines.push(`Model: ${data.model}`);
  if (data.date || data.time) lines.push(`Sana: ${data.date || "kelishiladi"}, ${data.time || ""}`);
  if (data.pay) lines.push(`To'lov turi: ${data.pay}`);
  if (data.type === "credit" && data.down) lines.push(`Boshlang'ich to'lov: ${data.down}`);
  if (data.note) lines.push(`Izoh: ${data.note}`);
  if (LANG !== "uz" && data.variantUz) lines.push(`Tanlangan variant: ${data.variantUz}`);
  if (LANG !== "uz") lines.push(`Mijoz tili: ${LANG_NAMES[LANG]}`);
  const title = [TYPE_TITLES[type], data.part || data.model].filter(Boolean).join(" — ");
  try {
    const r = await fetch(LEAD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type, title, text: lines.join("\n"),
        name: data.name || "", surname: data.surname || "", phone: data.phone || "",
        page: location.href, lang: LANG, website: data.website || ""
      })
    });
    return r.ok;
  } catch (e) {
    return false;
  }
}

/* Formadan yuborish: tugma "Yuborilmoqda…" bo'ladi, natija toast'da.
   Xato bo'lsa — mijozga telefon raqam ko'rsatiladi, forma tozalanmaydi. */
async function submitLead(form, data, okMsg) {
  const btn = $('[type="submit"]', form);
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = t("form.sending");
  const hp = form.elements.website;
  const ok = await sendLead({ ...data, website: hp ? hp.value : "" });
  btn.disabled = false;
  btn.textContent = label;
  toast(ok ? (okMsg || t("toast.ok")) : t("toast.fail", { phone: CONFIG.phoneText }));
  if (ok) form.reset();
  return ok;
}
/* Botlar uchun yashirin maydon (odam ko'rmaydi, to'ldirmaydi) */
const HONEYPOT = '<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">';

/* Telefon maskasi: +998 90 123 45 67 */
function bindPhoneMask(input) {
  input.addEventListener("input", e => {
    let d = e.target.value.replace(/\D/g, "");
    if (!d.startsWith("998")) d = "998" + d;
    d = d.slice(0, 12);
    const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
    e.target.value = "+" + p.join(" ");
  });
}
const phoneOk = v => v.replace(/\D/g, "").length >= 12;

/* =========================================================
   UMUMIY ISHGA TUSHIRISH — sahifa kodi boshida chaqiriladi
   ========================================================= */
/* Manzilni toza saqlash: "/index.html" va "#home" ko'rsatilmaydi */
function cleanUrl() {
  const path = location.pathname.replace(/\/index\.html$/, "/");
  const hash = location.hash === "#home" ? "" : location.hash;
  if (path !== location.pathname || hash !== location.hash)
    history.replaceState(null, "", path + location.search + hash);
}

function initCommon() {
  cleanUrl();
  renderChrome();
  applyI18n();
  // Bosh sahifada logotip: tepaga qaytadi, manzilga "#home" qo'shilmaydi
  document.addEventListener("click", e => {
    if (PAGE !== "home" || !e.target.closest('a[href="#home"]')) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", location.pathname.replace(/\/index\.html$/, "/") + location.search);
    $("#nav") && $("#nav").classList.remove("open");
  });

  // Til almashtirish — tanlov saqlanadi va sahifa shu tilda qayta ochiladi
  // Til oynasini ochish / yopish
  const langModal = $("#langModal"), langBtn = $("#langBtn");
  const openLang = () => {
    langModal.hidden = false;
    document.body.style.overflow = "hidden";
    ($(".lang-opt.active", langModal) || $(".lang-opt", langModal)).focus();
  };
  const closeLang = () => {
    langModal.hidden = true;
    document.body.style.overflow = "";
    langBtn.focus();
  };
  langBtn.addEventListener("click", openLang);
  langModal.addEventListener("click", e => {
    if (e.target === langModal || e.target.closest("[data-lang-close]")) closeLang();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !langModal.hidden) closeLang(); });
  $("#langSwitch").addEventListener("click", e => {
    const cur = e.target.closest("[data-lang]");
    if (cur && cur.dataset.lang === LANG) closeLang();
  });

  $("#langSwitch").addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (!b || b.dataset.lang === LANG) return;
    try { localStorage.setItem("lang", b.dataset.lang); } catch (err) { /* saqlab bo'lmasa ham davom etamiz */ }
    location.reload();
  });

  // Kunduzgi / tungi rejim. Boshlang'ich rejim <head> dagi qisqa skriptda o'rnatiladi
  // (sahifa oq "yaltiramasligi" uchun). Tanlov localStorage "theme" da saqlanadi.
  const root = document.documentElement, themeBtn = $("#themeToggle");
  const syncThemeBtn = () => {
    const label = t(root.dataset.theme === "dark" ? "aria.themeLight" : "aria.themeDark");
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  };
  const setTheme = (mode, save) => {
    root.dataset.theme = mode;
    if (save) { try { localStorage.setItem("theme", mode); } catch (err) { /* saqlab bo'lmasa ham ishlaydi */ } }
    syncThemeBtn();
  };
  if (!root.dataset.theme) setTheme("light");
  syncThemeBtn();
  themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
  // Foydalanuvchi o'zi tanlamagan bo'lsa — qurilma sozlamasi o'zgarganda ergashamiz
  const sysDark = window.matchMedia("(prefers-color-scheme: dark)");
  sysDark.addEventListener("change", e => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* — */ }
    if (!saved) setTheme(e.matches ? "dark" : "light");
  });

  // Header: bosh sahifada pastga tushganda oq, boshqa sahifalarda doim oq
  const header = $("#header");
  const onScroll = () => {
    header.classList.toggle("scrolled", PAGE !== "home" || window.scrollY > 40);
    // Bosh sahifa boshida (hero) pastki tugmalar yashirin — faqat telefonda (CSS)
    document.body.classList.toggle("at-top", PAGE === "home" && window.scrollY < 300);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobil menyu
  $("#burger").addEventListener("click", () => {
    header.classList.add("scrolled");
    $("#nav").classList.toggle("open");
  });
  $$("#nav a:not(.nav-dd-toggle)").forEach(a => a.addEventListener("click", () => {
    $("#nav").classList.remove("open");
    $("#navModels").classList.remove("open");
  }));

  // "Modellar" menyusi: kompyuterda sichqoncha olib borilganda ochiladi (CSS),
  // telefon menyusida esa bosilganda ochiladi/yopiladi
  const dd = $("#navModels"), ddToggle = $(".nav-dd-toggle", dd);
  const mobileMenu = window.matchMedia("(max-width:1240px)");
  ddToggle.addEventListener("click", e => {
    if (!mobileMenu.matches) return; // kompyuterda — oddiy havola (#models)
    e.preventDefault();
    const open = dd.classList.toggle("open");
    ddToggle.setAttribute("aria-expanded", String(open));
  });
  dd.addEventListener("mouseenter", () => { if (!mobileMenu.matches) ddToggle.setAttribute("aria-expanded", "true"); });
  dd.addEventListener("mouseleave", () => { if (!mobileMenu.matches) ddToggle.setAttribute("aria-expanded", "false"); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && dd.contains(document.activeElement)) { document.activeElement.blur(); dd.classList.remove("open"); }
  });
}

/* Ekranga chiqqanda ohista paydo bo'lish — sahifa kodi oxirida chaqiriladi */
function observeReveal() {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$(".reveal:not(.visible)").forEach(el => io.observe(el));
}
