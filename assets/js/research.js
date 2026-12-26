/* ==========================================================================
   research.js: draws the Research page, the Publications page and the
   page of each paper, all from content.js.
     <body data-view="research">      research/index.html  (home.themes)
     <body data-view="publications">  publications/index.html
     <body data-view="paper" data-slug="<slug>">  research/<slug>/index.html
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) return;
  const $ = (sel) => document.querySelector(sel);
  const list = (items, fn) => (items || []).map(fn).join("");
  const D = window.Diagrams;
  const root = document.body.dataset.root || "";
  const view = document.body.dataset.view;
  const papers = (S.research && S.research.items) || [];
  const paperUrl = (p) => `${root}research/${p.slug}/`;
  const el = $("#content");
  if (!el) return;

  // My name in bold wherever authors are listed
  const me = (authors) => authors.replace(/Hai Canh LE/g, "<b class=\"me\">Hai Canh LE</b>");

  const STATUS = [["published", "Journal articles"], ["submitted", "Submitted"], ["preparation", "In preparation"]];
  const extLinks = (p) => list(p.links, (l) => l.url
    ? `<a href="${l.url}" target="_blank" rel="noopener">${l.text}</a>`
    : `<span class="note">${l.text}</span>`);

  // One paper in citation style
  const cite = (p) => `
    <li>
      <span class="pub-authors">${me(p.authors)}.</span>
      <span class="pub-title"><a href="${paperUrl(p)}">${p.title}</a>.</span>
      <span class="pub-where">${p.where}.</span>
      <div class="pub-links"><a href="${paperUrl(p)}">${p.abstract ? "Abstract" : "Summary"}</a>${extLinks(p)}</div>
    </li>`;

  /* ---------- Research ---------- */
  if (view === "research") {
    const themes = (S.home && S.home.themes) || [];
    el.innerHTML = `
      <div class="side"><h1 class="page-title">Research</h1></div>
      <div class="main">${list(themes, (t) => {
        const refs = (t.papers || []).map((slug) => papers.find((p) => p.slug === slug)).filter(Boolean);
        return `
        <section class="section theme" id="${t.id}">
          <h2>${t.title}</h2>
          <p>${t.text}</p>
          ${refs.length ? `<ol class="pubs">${list(refs, cite)}</ol>` : ""}
        </section>`;
      })}</div>`;
    // the sections are drawn after load, so jump to #<id> once they exist
    const jump = () => {
      const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" });
    };
    jump();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump); // text height settles
  }

  /* ---------- Publications ---------- */
  if (view === "publications") {
    el.innerHTML = `
      <div class="side"><h1 class="page-title">Publications</h1></div>
      <div class="main">${list(STATUS, ([status, heading]) => {
        const items = papers.filter((p) => p.status === status);
        return items.length ? `<section class="section"><h2>${heading}</h2><ol class="pubs">${list(items, cite)}</ol></section>` : "";
      })}</div>`;
  }

  /* ---------- One paper ---------- */
  if (view === "paper") {
    const p = papers.find((x) => x.slug === document.body.dataset.slug);
    if (!p) return;
    document.title = `${p.title.replace(/<[^>]+>/g, "")} | ${S.profile.name}`;
    const status = (STATUS.find(([s]) => s === p.status) || [, ""])[1];
    const links = extLinks(p);

    el.innerHTML = `
      <div class="side"><p class="crumbs"><a href="${root}publications/">Publications</a> / ${status}</p></div>
      <div class="main">
      <h1 class="paper-title">${p.title}</h1>
      <p class="paper-authors">${me(p.authors)}</p>
      <p class="paper-where">${p.where}</p>
      ${links ? `<p class="paper-links">${links}</p>` : ""}
      ${p.abstract ? `<h2>Abstract</h2><p class="abstract">${p.abstract}</p>` : ""}
      ${(p.bullets || []).length ? `<h2>My part in this work</h2><ul>${list(p.bullets, (b) => `<li>${b}</li>`)}</ul>` : ""}
      ${p.diagram && D && D.method[p.diagram] ? `<h2>${p.diagramTitle || "Figures"}</h2>${list(p.application, (t) => `<p>${t}</p>`)}<div class="method-card" data-diagram="${p.diagram}"></div>` : ""}
      ${(p.keywords || []).length || p.msc ? `<div class="paper-meta">
        ${(p.keywords || []).length ? `<p>Keywords: ${p.keywords.join(", ")}</p>` : ""}
        ${p.msc ? `<p>MSC 2020: ${p.msc}</p>` : ""}
      </div>` : ""}
      </div>`;

    const card = el.querySelector(".method-card[data-diagram]");
    if (card) {
      try {
        D.method[p.diagram](card);
        if (D.syncSMIL) D.syncSMIL();
      } catch (err) {
        console.error(`Diagram "${p.diagram}" failed`, err);
      }
    }
    // Formulas written as $...$ or $$...$$ (KaTeX, loaded on the paper pages)
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false,
      });
    }
  }
})();
