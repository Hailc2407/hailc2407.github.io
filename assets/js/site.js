/* ==========================================================================
   site.js: parts shared by every page (menu, footer, theme switch).
   The CV opens as a PDF in a new tab.
   Each page sets <body data-root="">, "../" or "../../" so links resolve,
   and data-page="notes/" (etc.) to mark its menu item.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) return;
  const $ = (sel) => document.querySelector(sel);
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";
  const href = (url) => (/^(https?:|mailto:)/.test(url) ? url : root + url);

  /* ---------- Menu ---------- */
  const nav = $("#nav-links");
  if (nav) {
    nav.innerHTML = (S.nav || []).map((l) => {
      if (l.cv) return S.profile.cv ? `<a href="${root}${S.profile.cv}" target="_blank" rel="noopener">${l.text}</a>` : "";
      const current = page && l.url === page;
      const external = /\.pdf$/.test(l.url) ? ` target="_blank" rel="noopener"` : "";
      return `<a href="${href(l.url)}"${current ? ` aria-current="page"` : ""}${external}>${l.text}</a>`;
    }).join("");
  }
  const brand = $(".brand");
  if (brand) brand.href = root || "./";

  /* ---------- Footer ---------- */
  const footer = $("#footer");
  if (footer) {
    const P = S.profile;
    footer.innerHTML =
      `<p>${P.name} · ${P.location} · <a href="mailto:${P.email}">${P.email}</a></p>` +
      (S.meta && S.meta.lastUpdated ? `<p>Last updated ${S.meta.lastUpdated}</p>` : "");
  }

  /* ---------- Theme switch ---------- */
  const btn = $("#theme-toggle");
  const meta = $('meta[name="theme-color"]');
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (meta) meta.content = theme === "dark" ? "#17181a" : "#ffffff";
    window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
  };
  apply(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  if (btn) btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
  });

  /* ---------- Mobile menu ---------- */
  const header = $(".navbar");
  const menu = $("#menu-btn");
  if (header && menu) {
    const setOpen = (open) => {
      header.classList.toggle("nav-open", open);
      menu.setAttribute("aria-expanded", String(open));
    };
    menu.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });
    if (nav) nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  }
})();
