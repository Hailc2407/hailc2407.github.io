/* ==========================================================================
   notes.js: shared script for the Notes pages.
   Reads window.SITE from content.js, so post titles and the list of notes
   are edited there. Each page sets <body data-root="../" or "../../">
   and, for a post, data-slug="<slug>".
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) return;
  const $ = (sel) => document.querySelector(sel);
  const root = document.body.dataset.root || "../";
  const slug = document.body.dataset.slug || "";
  const N = S.notes || { series: [], posts: [] };

  // Same menu as the homepage: its sections link back to it, this page is active.
  // <body data-page="activities/"> marks the Activities page; Notes is the default.
  const page = document.body.dataset.page || "notes/";
  const SECTIONS = [
    ["about", "About"], ["news", "News"], ["education", "Education"], ["research", "Research"],
    ["experience", "Experience"], ["skills", "Skills"], ["honors", "Honors"],
    ["referees", "Referees"], ["contact", "Contact"],
  ];
  const hidden = new Set(S.hiddenSections || []);
  $("#nav-links").innerHTML =
    SECTIONS.filter(([id]) => !hidden.has(id))
      .map(([id, label]) => `<a href="${root}#${id}">${label}</a>`).join("") +
    (S.navLinks || []).map((l) =>
      `<a href="${root}${l.url}" class="${l.url === page ? "is-active" : ""}" aria-current="${l.url === page ? "page" : "false"}">${l.text}</a>`).join("");
  $(".brand").href = root;

  const seriesOf = (id) => N.series.find((s) => s.id === id) || { title: id };
  const inSeries = (id) => N.posts.filter((p) => p.series === id).sort((a, b) => a.part - b.part);
  const url = (p) => `${root}notes/${p.slug}/`;

  /* ---------- List page ---------- */
  const listEl = $("#notes-list");
  if (listEl) {
    if ($("#notes-intro")) $("#notes-intro").innerHTML = N.intro || "";
    const withPosts = N.series.filter((s) => inSeries(s.id).length);
    listEl.innerHTML = withPosts.length ? withPosts.map((s) => `
        <section class="series" id="${s.id}">
          <div class="series-head"><h2>${s.title}</h2></div>
          ${s.desc ? `<p class="series-desc">${s.desc}</p>` : ""}
          ${inSeries(s.id).map((p) => `
          <a class="note-card" href="${url(p)}">
            <span class="note-part">Part ${p.part}</span>
            <div>
              <h3>${p.title}</h3>
              ${p.summary ? `<p>${p.summary}</p>` : ""}
              <span class="note-meta">${p.date || ""}</span>
            </div>
          </a>`).join("")}
        </section>`).join("")
      : `<p class="note-soon">No notes yet.</p>`;
  }

  /* ---------- Post page ---------- */
  const post = N.posts.find((p) => p.slug === slug);
  if (post) {
    const s = seriesOf(post.series);
    const siblings = inSeries(post.series);
    const i = siblings.indexOf(post);
    const prev = siblings[i - 1];
    const next = siblings[i + 1];
    document.title = `${post.title} | Notes | ${S.profile.name}`;
    if ($("#crumbs")) $("#crumbs").innerHTML = `<a href="${root}notes/">Notes</a> / <a href="${root}notes/#${s.id}">${s.title}</a>`;
    if ($("#post-title")) $("#post-title").innerHTML = post.title;
    if ($("#post-meta")) $("#post-meta").innerHTML =
      `<span class="series-tag">${s.title} · Part ${post.part}</span>${post.date ? `<span>${post.date}</span>` : ""}`;
    if ($("#post-nav")) $("#post-nav").innerHTML =
      (prev ? `<a class="prev" href="${url(prev)}"><small>← Part ${prev.part}</small>${prev.title}</a>` : `<a class="prev" href="${root}notes/"><small>←</small>All notes</a>`) +
      (next ? `<a class="next" href="${url(next)}"><small>Part ${next.part} →</small>${next.title}</a>` : "");
  }

  /* ---------- Activities page ---------- */
  const actEl = $("#activities-list");
  if (actEl) {
    const A = S.activities || { items: [] };
    if ($("#activities-intro")) $("#activities-intro").innerHTML = A.intro || "";
    actEl.innerHTML = (A.items || []).length ? A.items.map((a) => `
        <article class="activity" id="${a.id}">
          <h2>${a.title}</h2>
          <p class="activity-meta">${[a.when, a.where].filter(Boolean).join(" · ")}${a.role ? ` <span class="activity-role">${a.role}</span>` : ""}</p>
          ${a.photo ? `<figure class="activity-photo">
            <img src="${a.photo.src}" alt="${a.photo.alt || ""}"${a.photo.w ? ` width="${a.photo.w}" height="${a.photo.h}"` : ""} loading="lazy" decoding="async">
            ${a.photo.caption ? `<figcaption>${a.photo.caption}</figcaption>` : ""}
          </figure>` : ""}
          <div class="activity-body">${(a.paragraphs || []).map((p) => `<p>${p}</p>`).join("")}</div>
          ${(a.links || []).length ? `<div class="tags">${a.links.map((l) =>
            `<a class="tag link" href="${l.url}"${/^https?:/.test(l.url) ? ` target="_blank" rel="noopener"` : ""}>${l.text}</a>`).join("")}</div>` : ""}
        </article>`).join("")
      : `<p class="note-soon">Nothing here yet.</p>`;
    // the list is drawn after load, so jump to #anchor once it exists
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  /* ---------- Footer ---------- */
  if ($("#footer")) $("#footer").innerHTML =
    `<p>© ${new Date().getFullYear()} ${S.profile.name}</p><p><a href="${root}">Homepage</a>${(S.navLinks || []).map((l) => ` · <a href="${root}${l.url}">${l.text}</a>`).join("")}</p>`;

  /* ---------- Theme toggle (same behaviour as the homepage) ---------- */
  const btn = $("#theme-toggle");
  const meta = $('meta[name="theme-color"]');
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (meta) meta.content = theme === "dark" ? "#0b0e15" : "#ffffff";
    window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
  };
  apply(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  btn.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(nextTheme);
    try { localStorage.setItem("theme", nextTheme); } catch (e) { /* private mode */ }
  });

  /* ---------- Mobile menu ---------- */
  const header = $(".navbar");
  const menu = $("#menu-btn");
  const setOpen = (open) => {
    header.classList.toggle("nav-open", open);
    menu.setAttribute("aria-expanded", String(open));
  };
  menu.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });

  /* ---------- Scroll progress ---------- */
  const bar = $(".progress");
  if (bar) {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }
})();
