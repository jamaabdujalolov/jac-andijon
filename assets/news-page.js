/* =========================================================
   YANGILIK SAHIFASI — news/news.html?n=<slug>
   ---------------------------------------------------------
   Bitta shablon: manzildagi ?n= dan yangilikni topadi va
   hamma narsani data/news.js dagi ma'lumotdan chizadi.
   ========================================================= */

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Matnni bloklarga bo'lib chizish (bo'sh qator — yangi blok):
   "## " — sarlavha, "- " — ro'yxat, "|" — jadval, qolgani — xatboshi */
const cells = line => line.replace(/^\s*\|/, "").split("|").map(c => esc(c.trim()));
const renderBody = text => L(text || "").split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map(b => {
  const lines = b.split("\n").map(l => l.trim());
  if (b.startsWith("## ")) return `<h2>${esc(b.slice(3))}</h2>`;
  if (lines.every(l => l.startsWith("- "))) return `<ul>${lines.map(l => `<li>${esc(l.slice(2))}</li>`).join("")}</ul>`;
  if (lines.every(l => l.startsWith("|"))) {
    const [head, ...rows] = lines.map(cells);
    return `<div class="na-table"><table>
      <thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  }
  return `<p>${esc(b).replace(/\n/g, "<br>")}</p>`;
}).join("");

function renderNewsPage() {
  const slug = new URLSearchParams(location.search).get("n") || "";
  const item = NEWS.find(n => n.slug === slug);
  const main = $("#newsPage");
  const backHref = homeLink("#news");
  const backLink = `<a class="back-link" href="${backHref}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>${t("newsPage.back")}</a>`;

  if (!item) {
    document.title = `${t("newsPage.notFound")} | JAC MOTORS Andijon`;
    const robots = document.createElement("meta");
    robots.name = "robots"; robots.content = "noindex";
    document.head.appendChild(robots);
    main.innerHTML = `
    <section class="mp-top mp-notfound">
      <div class="container">
        ${backLink}
        <h1>${t("newsPage.notFound")}</h1>
        <p class="desc">${t("newsPage.notFoundText")}</p>
        <a class="btn btn-gradient" href="${backHref}">${t("newsPage.toList")}</a>
      </div>
    </section>`;
    return;
  }

  document.title = t("newsPage.metaTitle", { title: L(item.title) });
  const gallery = item.gallery || [];

  main.innerHTML = `
  <article class="mp-top news-article">
    <div class="container">
      ${backLink}
      <div class="na-wrap">
        <span class="eyebrow">${t("news.eyebrow")}</span>
        <h1>${L(item.title)}</h1>
        ${item.date && item.date !== "—" ? `<time class="na-date">${item.date}</time>` : ""}
        ${item.excerpt ? `<p class="na-lead">${esc(L(item.excerpt))}</p>` : ""}
        <div class="na-image"><img src="${asset(item.image)}" alt="${esc(L(item.title))}" fetchpriority="high"></div>
        <div class="na-text">${renderBody(item.text)}</div>
        ${gallery.length ? `<div class="na-gallery">${gallery.map(src => `<img src="${asset(src)}" alt="" loading="lazy">`).join("")}</div>` : ""}
        <div class="na-cta">
          <a class="btn btn-gradient" href="${homeLink("#booking")}">${t("hero.book")}</a>
          <a class="btn btn-outline" href="${homeLink("#models")}">${t("newsPage.models")}</a>
        </div>
      </div>
    </div>
  </article>`;

  // Yuklanmagan qo'shimcha rasmlarni yashirish
  $$(".na-gallery img").forEach(img => img.addEventListener("error", () => img.remove()));
}

document.addEventListener("DOMContentLoaded", () => {
  initCommon();
  renderNewsPage();
  observeReveal();
});
