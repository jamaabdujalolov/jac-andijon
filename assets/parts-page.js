/* =========================================================
   EHTIYOT QISMLAR SAHIFASI — parts/parts.html
   ---------------------------------------------------------
   Ma'lumot: data/parts.js (PARTS, PART_CATEGORIES).
   Qidiruv (nomi / artikul), model va turkum bo'yicha filtr.
   "Buyurtma berish" — qismni pastdagi formaga tanlaydi; forma
   ism + telefon bilan serverga (amoCRM) yuboradi.
   ========================================================= */

const pEsc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pSvg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

/* Turkum belgilari (rasm bo'lmaganda) */
const PART_ICONS = {
  filters:    '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
  brakes:     '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  engine:     '<path d="M4 10h3l2-3h6v3h3l2 2v5h-2v2H9l-2-2H4z"/><path d="M2 12v4"/>',
  suspension: '<path d="M12 2v3M12 19v3"/><path d="M8 5h8M8 19h8"/><path d="M9 8l6 2-6 2 6 2-6 2"/>',
  electric:   '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  body:       '<path d="M3 15v-3l2-5h14l2 5v3z"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
  oils:       '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>'
};
const ICON_SEARCH = '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';

const carName = id => (CARS.find(c => c.id === id) || {}).name || id;
const partPrice = p => p.price
  ? `<small>${t("price.label")}</small><b>${fmt(p.price)}</b>`
  : `<small>${t("price.label")}</small><b class="ask">${t("parts.priceAsk")}</b>`;

function partCard(p) {
  const visual = p.image
    ? `<img src="${asset(p.image)}" alt="${pEsc(L(p.name))}" loading="lazy" data-cat="${p.category}">`
    : `<span class="part-ico">${pSvg(PART_ICONS[p.category] || PART_ICONS.engine)}</span>`;
  const stock = p.inStock === true ? `<span class="part-stock in">${t("parts.inStock")}</span>`
    : p.inStock === false ? `<span class="part-stock">${t("parts.onOrder")}</span>` : "";
  const fits = p.models && p.models.length ? p.models.map(carName).join(", ") : t("parts.fitsAsk");
  return `
  <article class="part-card">
    <div class="part-visual">${visual}${stock}</div>
    <div class="part-body">
      <span class="part-cat">${t("partcat." + p.category)}</span>
      <h3>${pEsc(L(p.name))}</h3>
      <dl class="part-meta">
        <div><dt>${t("parts.sku")}</dt><dd>${isEmpty(p.sku) ? "—" : pEsc(p.sku)}</dd></div>
        <div><dt>${t("parts.fits")}</dt><dd>${pEsc(fits)}</dd></div>
      </dl>
      <div class="car-price">${partPrice(p)}</div>
      <button type="button" class="btn btn-primary btn-block" data-part="${pEsc(p.id)}">${t("btn.order")}</button>
    </div>
  </article>`;
}

function renderPartsPage() {
  document.title = t("parts.metaTitle");
  const md = $('meta[name="description"]');
  if (md) md.content = t("parts.metaDesc");

  // Faqat ro'yxatda bor modellar va turkumlar filtrda ko'rsatiladi
  const usedModels = new Set(PARTS.flatMap(p => p.models || []));
  const modelOpts = CARS.filter(c => usedModels.has(c.id));
  const cats = PART_CATEGORIES.filter(c => PARTS.some(p => p.category === c));

  $("#partsPage").innerHTML = `
  <section class="mp-top parts-top">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">${t("parts.eyebrow")}</span>
        <h1>${t("parts.title")}</h1>
        <p>${t("parts.text")}</p>
      </div>

      <div class="parts-tools">
        <label class="parts-search">
          ${pSvg(ICON_SEARCH)}
          <input class="input" type="search" id="partsQuery" placeholder="${t("parts.searchPh")}" aria-label="${t("parts.searchPh")}">
        </label>
        <select class="input" id="partsModel" aria-label="${t("parts.fits")}">
          <option value="">${t("parts.allModels")}</option>
          ${modelOpts.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
        </select>
      </div>
      ${cats.length > 1 ? `
      <div class="filters parts-cats" id="partsCats">
        <button class="filter active" data-cat="">${t("filter.all")}</button>
        ${cats.map(c => `<button class="filter" data-cat="${c}">${t("partcat." + c)}</button>`).join("")}
      </div>` : ""}

      <p class="parts-count" id="partsCount" aria-live="polite"></p>
      <div class="parts-grid" id="partsGrid"></div>

      <form class="form-card parts-form" id="partsForm" novalidate>
        <h3>${t("parts.askTitle")}</h3>
        <p>${t("parts.askText")}</p>
        <p class="parts-selected" id="partsSelected" hidden></p>
        <div class="form-grid">
          <div class="field">
            <label for="pName">${t("form.name")}</label>
            <input class="input" id="pName" name="name" placeholder="${t("form.name.ph")}" autocomplete="name">
          </div>
          <div class="field">
            <label for="pPhone">${t("form.phone")}</label>
            <input class="input" id="pPhone" name="phone" type="tel" inputmode="tel" placeholder="+998 __ ___ __ __" autocomplete="tel">
          </div>
          <div class="field full">
            <label for="pNote">${t("form.note")}</label>
            <textarea class="input" id="pNote" name="note" rows="3" placeholder="${t("parts.notePh")}"></textarea>
          </div>
        </div>
        ${HONEYPOT}
        <button type="submit" class="btn btn-gradient btn-block">${t("parts.askBtn")}</button>
        <p class="note">${t("form.hint")}</p>
      </form>
    </div>
  </section>`;

  const state = { q: "", model: "", cat: "" };
  const norm = s => String(s || "").toLowerCase().replace(/[\s\-_.]/g, "");

  function draw() {
    const q = norm(state.q);
    const list = PARTS.filter(p =>
      (!state.cat || p.category === state.cat) &&
      (!state.model || (p.models || []).includes(state.model)) &&
      (!q || norm(L(p.name)).includes(q) || norm(p.name && p.name.uz).includes(q) || norm(p.sku).includes(q))
    );
    $("#partsCount").textContent = t("parts.count", { n: list.length });
    $("#partsGrid").innerHTML = list.length
      ? list.map(partCard).join("")
      : `<div class="parts-empty">${pSvg(ICON_SEARCH)}<p>${t("parts.empty")}</p></div>`;
    $$("#partsGrid img").forEach(img => img.addEventListener("error", () => {
      img.outerHTML = `<span class="part-ico">${pSvg(PART_ICONS[img.dataset.cat] || PART_ICONS.engine)}</span>`;
    }));
  }

  $("#partsQuery").addEventListener("input", e => { state.q = e.target.value; draw(); });
  $("#partsModel").addEventListener("change", e => { state.model = e.target.value; draw(); });
  const catsEl = $("#partsCats");
  if (catsEl) catsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    $$(".filter", catsEl).forEach(x => x.classList.toggle("active", x === b));
    draw();
  });

  // "Buyurtma berish": qism tanlanadi va pastdagi formaga o'tiladi
  // (menejer uchun matn doim o'zbekcha)
  let picked = null;
  const sel = $("#partsSelected");
  $("#partsGrid").addEventListener("click", e => {
    const b = e.target.closest("[data-part]");
    if (!b) return;
    const p = PARTS.find(x => x.id === b.dataset.part);
    if (!p) return;
    picked = {
      part: (p.name && p.name.uz) || L(p.name),
      sku: isEmpty(p.sku) ? "" : p.sku,
      model: state.model ? carName(state.model) : (p.models || []).map(carName).join(", ")
    };
    sel.textContent = t("parts.selected", { name: L(p.name) + (picked.sku ? ` (${picked.sku})` : "") });
    sel.hidden = false;
    $("#partsForm").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#pName").focus({ preventScroll: true }), 500);
  });

  const f = $("#partsForm");
  bindPhoneMask($("#pPhone"));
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
    const ok = await submitLead(f, {
      type: "part", name: data.name.trim(), phone: data.phone, note: data.note.trim(),
      part: picked ? picked.part : state.q.trim(),
      sku: picked ? picked.sku : "",
      model: picked ? picked.model : (state.model ? carName(state.model) : "")
    }, t("parts.toast"));
    if (ok) { picked = null; sel.hidden = true; }
  });

  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  initCommon();
  renderPartsPage();
});
