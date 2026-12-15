/* =========================================================
   MODEL SAHIFASI — models/model.html?m=<slug>
   ---------------------------------------------------------
   Bitta shablon: manzildagi ?m= dan modelni topadi va
   hamma narsani data/models.js dagi ma'lumotdan chizadi.
   Bu yerda narx yoki texnik qiymat YOZILMAYDI.
   ========================================================= */

/* 6 ta asosiy ko'rsatkich — ikonkali kartalar */
const KEY_ICONS = {
  seats:  '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  power:  '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  cargo:  '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  engine: '<rect x="3" y="8" width="14" height="10" rx="2"/><path d="M7 8V5h6v3M17 11h2l2-2v8l-2-2h-2M1 12h2"/>',
  speed:  '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  fuel:   '<path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 10h12M15 8h2a2 2 0 0 1 2 2v6a2 2 0 0 0 4 0V8l-3-3"/>',
  weight: '<path d="M6 8h12l3 13H3z"/><circle cx="12" cy="5" r="3"/>',
  box:    '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M2 12h20M8 7V4h8v3"/>',
  drive:  '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M6 9v6M18 9v6M9 12h6"/>',
  drop:   '<path d="M12 2.7s-6 6.4-6 11.3a6 6 0 0 0 12 0c0-4.9-6-11.3-6-11.3z"/>',
  car:    '<path d="M5 17H3v-5l2-5h12l3 5h1v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5M5 12h15"/>',
  clearance: '<path d="M3 13l2-5h14l2 5v3H3z"/><path d="M3 21h18M7 16v5M17 16v5"/>',
  gears:  '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>'
};
/* Ikonkali kartalar to'plamlari — data/models.js dagi specSet bo'yicha */
const KEY = {
  seats:           { k: "seats",           icon: "seats",  label: "spec.seats",           unit: "" },
  power:           { k: "power",           icon: "power",  label: "key.power",            unit: "unit.hp" },
  payload:         { k: "payload",         icon: "weight", label: "key.payload",          unit: "unit.kg" },
  cargoVolume:     { k: "cargoVolume",     icon: "cargo",  label: "key.cargoVolume",      unit: "unit.l" },
  cargoSpace:      { k: "cargoSpace",      icon: "box",    label: "key.cargoSpace",       unit: "unit.m3" },
  bedSize:         { k: "bedSize",         icon: "box",    label: "key.bedSize",          unit: "unit.mm" },
  engineVolume:    { k: "engineVolume",    icon: "engine", label: "key.engineVolume",     unit: "unit.l" },
  topSpeed:        { k: "topSpeed",        icon: "speed",  label: "key.topSpeed",         unit: "unit.kmh" },
  drive:           { k: "drive",           icon: "drive",  label: "spec.drive",           unit: "" },
  fuelConsumption: { k: "fuelConsumption", icon: "fuel",   label: "key.fuelConsumption",  unit: "unit.l100" },
  fuelTank:        { k: "fuelTank",        icon: "drop",   label: "key.fuelTank",         unit: "unit.l" },
  curbWeight:      { k: "curbWeight",      icon: "car",    label: "key.curbWeight",       unit: "unit.kg" },
  weight:          { k: "weight",          icon: "car",    label: "key.weight",           unit: "unit.kg" },
  groundClearance: { k: "groundClearance", icon: "clearance", label: "key.groundClearance", unit: "unit.mm" },
  gears:           { k: "gears",           icon: "gears",  label: "key.gears",            unit: "" },
  torque:          { k: "torque",          icon: "gears",  label: "key.torque",           unit: "unit.nm" },
  engine:          { k: "engine",          icon: "engine", label: "spec.engine",          unit: "" },
  body:            { k: "body",            icon: "cargo",  label: "spec.body",            unit: "" }
};
const SPEC_SETS = {
  passenger: ["seats", "power", "payload", "engineVolume", "topSpeed", "fuelConsumption"],
  van:       ["seats", "power", "cargoSpace", "payload", "engineVolume", "fuelConsumption"],
  pickup:    ["seats", "power", "bedSize", "payload", "drive", "fuelConsumption"],
  crossover: ["seats", "power", "cargoVolume", "engineVolume", "topSpeed", "fuelConsumption"]
};
/* Modelda keySpecs ro'yxati bo'lsa — aynan o'sha kartalar, bo'lmasa specSet to'plami */
const keySpecsFor = car => (car.keySpecs || SPEC_SETS[car.specSet] || SPEC_SETS.passenger).map(k => KEY[k]).filter(Boolean);
const keyValue = (car, s) => s.k === "body" ? specVal("body", car.specs.body) : withUnit(car.specs[s.k], s.unit);
/* Texnik xususiyatlar — guruhlar va qatorlar tartibi.
   Modelning specs ichida bor kalitlargina chiqadi (null → "—"); bo'sh guruh ko'rinmaydi. */
const TECH_GROUPS = [
  { title: "tech.main",      rows: ["body", "seats", "modification", "purpose", "dimensions", "wheelbase", "groundClearance", "curbWeight", "weight", "grossWeight", "payload", "cargoVolume", "cargoSpace", "cargoDims", "bedSize"] },
  { title: "tech.engine",    rows: ["engine", "engineVolume", "power", "torque", "topSpeed", "fuelConsumption", "gearbox", "gears", "drive", "fuelTank", "fuel", "emission"] },
  { title: "tech.chassis",   rows: ["brakes", "steering", "tires", "frontSuspension", "rearSuspension"] },
  { title: "tech.interior",  rows: ["upholstery", "driverSeat", "rearSeat", "colors", "interiorColors"] },
  { title: "tech.equipment", rows: ["safety", "comfort"] }
];
const TECH_UNITS = { grossWeight: "unit.kg", cargoDims: "unit.mm", wheelbase: "unit.mm" };
const techLabel = k => t(KEY[k] ? KEY[k].label : "spec." + k);
const techValue = (k, v) => (k === "body" || k === "fuel") ? specVal(k, v) : withUnit(v, KEY[k] ? KEY[k].unit : TECH_UNITS[k]);

const withUnit = (v, unit) => isEmpty(v) ? "—" : `${L(v)}${unit ? " " + t(unit) : ""}`;
const svgIcon = inner => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

function renderModelPage() {
  const slug = new URLSearchParams(location.search).get("m") || "";
  const car = CARS.find(c => c.slug === slug);
  const main = $("#modelPage");
  const backHref = homeLink("#models");
  const backLink = `<a class="back-link" href="${backHref}">${svgIcon('<path d="M19 12H5M12 19l-7-7 7-7"/>')}${t("model.back")}</a>`;

  if (!car) {
    // Model topilmadi — modellar ro'yxatiga qaytarish
    document.title = `${t("model.notFound").replace(/[.。]$/, "")} | JAC MOTORS Andijon`;
    const robots = document.createElement("meta");
    robots.name = "robots"; robots.content = "noindex";
    document.head.appendChild(robots);
    main.innerHTML = `
    <section class="mp-top mp-notfound">
      <div class="container">
        ${backLink}
        <h1>${t("model.notFound")}</h1>
        <p class="desc">${t("model.notFoundText")}</p>
        <a class="btn btn-gradient" href="${backHref}">${t("model.toList")}</a>
        <div class="nf-list">
          ${CARS.filter(c => c.page).map(c => `<a class="btn btn-outline btn-sm" href="${modelUrl(c)}">${c.name}</a>`).join("")}
        </div>
      </div>
    </section>`;
    return;
  }

  // Sarlavha va meta description — tanlangan tilda
  document.title = t("model.metaTitle", { name: car.name });
  const md = $('meta[name="description"]');
  if (md) md.content = t("model.metaDesc", { name: car.name });

  // Galereya bo'lsa faqat o'sha rasmlar; bo'lmasa asosiy rasm ko'rsatiladi
  const images = car.gallery.length ? car.gallery : [car.image];
  const techGroups = TECH_GROUPS
    .map(g => ({ title: g.title, rows: g.rows.filter(k => k in car.specs) }))
    .filter(g => g.rows.length);
  const hasEmpty = techGroups.some(g => g.rows.some(k => isEmpty(car.specs[k])));
  // Ma'lumoti yo'q kartalar ko'rsatilmaydi
  const keySpecs = keySpecsFor(car).filter(s => !isEmpty(car.specs[s.k]));

  main.innerHTML = `
  <section class="mp-top">
    <div class="container">
      ${backLink}
      <div class="mp-hero">
        <div class="mp-info">
          <span class="eyebrow">${t("body." + car.label)}</span>
          <h1>${car.name}</h1>
          <div class="tagline">${L(car.tagline)}</div>
          <p class="desc">${L(car.desc)}</p>
          <div class="mp-price">
            ${car.installmentPrice
              ? `<small>${t("price.label")}${car.trim ? ` · ${t("price.trim", { t: t("trim." + car.trim) })}` : ""}</small>
                 <div class="amount">${fmt(car.installmentPrice)}</div>`
              : `<small>${t("price.label")}</small><div class="amount ask">${t("price.ask")}</div>`}
            <a href="#lead" class="btn btn-gradient btn-block">${t("hero.book")}</a>
          </div>
        </div>
        <div class="mp-image">
          <img src="${asset(car.image)}" alt="${car.name}" fetchpriority="high">
        </div>
      </div>

      ${keySpecs.length ? `<div class="key-specs">
        ${keySpecs.map(s => `
          <div class="key-spec">
            <div class="ico">${svgIcon(KEY_ICONS[s.icon])}</div>
            <b>${keyValue(car, s)}</b>
            <small>${t(s.label)}</small>
          </div>`).join("")}
      </div>` : ""}
    </div>
  </section>

  <section class="mp-section" id="specs">
    <div class="container">
      <h2>${t("model.techTitle")}</h2>
      <div class="tech-groups">
        ${techGroups.map(g => `
          <div class="tech-group">
            <h3>${t(g.title)}</h3>
            <dl class="tech-grid">
              ${g.rows.map(k => `<div class="tech-row"><dt>${techLabel(k)}</dt><dd>${techValue(k, car.specs[k])}</dd></div>`).join("")}
            </dl>
          </div>`).join("")}
      </div>
      ${hasEmpty ? `<p class="note">${t("model.techNote")}</p>` : ""}
    </div>
  </section>

  <section class="mp-section mp-gallery-sec">
    <div class="container">
      <h2>${t("model.galleryTitle")}</h2>
      <div class="gallery" id="gallery">
        ${images.map((src, i) => `
          <button type="button" class="gallery-item" data-i="${i}" aria-label="${t("aria.zoom")}">
            <img src="${asset(src)}" alt="${car.name} — ${i + 1}" loading="lazy">
          </button>`).join("")}
      </div>
    </div>
  </section>

  <section class="mp-section" id="lead">
    <div class="container">
      <form class="form-card mp-lead" id="leadForm" novalidate>
        <h2>${t("model.leadTitle", { name: car.name })}</h2>
        <p>${t("model.leadText")}</p>
        <div class="mp-lead-grid">
          <div class="field">
            <label for="lName">${t("form.name")}</label>
            <input class="input" id="lName" name="name" placeholder="${t("form.name.ph")}" autocomplete="name">
          </div>
          <div class="field">
            <label for="lPhone">${t("form.phone")}</label>
            <input class="input" id="lPhone" name="phone" type="tel" placeholder="+998 __ ___ __ __" autocomplete="tel">
          </div>
          <button type="submit" class="btn btn-gradient">${t("model.send")}</button>
        </div>
        ${HONEYPOT}
        <p class="note">${t("form.hint")}</p>
      </form>
    </div>
  </section>

  <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true">
    <button type="button" class="lb-btn lb-close" data-lb="close" aria-label="${t("aria.close")}">×</button>
    <button type="button" class="lb-btn lb-prev" data-lb="prev" aria-label="${t("aria.prev")}">‹</button>
    <img id="lbImg" alt="">
    <button type="button" class="lb-btn lb-next" data-lb="next" aria-label="${t("aria.next")}">›</button>
    <div class="lb-count" id="lbCount"></div>
  </div>`;

  // Yuklanmagan galereya rasmlarini yashirish (fayl hali qo'yilmagan bo'lsa)
  $$("#gallery img").forEach(img => img.addEventListener("error", () => img.closest(".gallery-item").remove()));

  initLightbox();
  initLeadForm(car);
}

/* Galereya — rasm bosilsa kattalashadi */
function initLightbox() {
  const lb = $("#lightbox"), img = $("#lbImg");
  let list = [], cur = 0;
  const show = i => {
    cur = (i + list.length) % list.length;
    img.src = list[cur].src;
    img.alt = list[cur].alt;
    $("#lbCount").textContent = list.length > 1 ? `${cur + 1} / ${list.length}` : "";
    $$(".lb-prev, .lb-next", lb).forEach(b => b.hidden = list.length < 2);
  };
  const open = el => {
    list = $$("#gallery img");
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    show(list.indexOf(el));
  };
  const close = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  $("#gallery").addEventListener("click", e => {
    const item = e.target.closest(".gallery-item");
    if (item) open($("img", item));
  });
  lb.addEventListener("click", e => {
    const a = e.target.closest("[data-lb]");
    if (a) { a.dataset.lb === "close" ? close() : show(cur + (a.dataset.lb === "next" ? 1 : -1)); return; }
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
  });
  // Telefonda surish
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50 && list.length > 1) show(cur + (dx < 0 ? 1 : -1));
  });
}

/* Qisqa ariza formasi: ism + telefon → server → amoCRM */
function initLeadForm(car) {
  const f = $("#leadForm");
  bindPhoneMask($("#lPhone"));
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    const errors = [];
    if (!data.name.trim()) errors.push(f.elements.name);
    if (!phoneOk(data.phone)) errors.push(f.elements.phone);
    $$(".input", f).forEach(i => i.style.borderColor = "");
    if (errors.length) {
      errors.forEach(i => i.style.borderColor = "#e5484d");
      toast(t("toast.errShort"));
      return;
    }
    await submitLead(f, { type: "contact", name: data.name.trim(), phone: data.phone, model: car.name });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCommon();
  renderModelPage();
  observeReveal();
});
