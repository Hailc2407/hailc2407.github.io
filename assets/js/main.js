/* ==========================================================================
   main.js: draws the homepage from window.SITE (content.js).
   Menu, footer and theme switch live in site.js;
   the Research and Publications pages are drawn by research.js.
   ========================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  if (!S) return;
  const $ = (sel) => document.querySelector(sel);
  const list = (items, fn) => (items || []).map(fn).join("");
  const has = (v) => Array.isArray(v) && v.length > 0;
  const P = S.profile;
  const H = S.home || {};
  const C = S.contact || {};

  /* ---------- Name, position, links, CV button ---------- */
  const LINKS = { scholar: "Google Scholar", orcid: "ORCID", github: "GitHub", linkedin: "LinkedIn", researchgate: "ResearchGate" };
  // Small one-colour icons (24 × 24, drawn in the text colour)
  const ICON = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3.8 6.5 8.2 6.3 8.2-6.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    github: '<path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.84 9.72.5.09.68-.22.68-.49l-.01-1.71c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9l-.01 2.81c0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.24C22 6.58 17.52 2 12 2z"/>',
    linkedin: '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>',
  };
  const icon = (name) => ICON[name] ? `<svg class="li-icon" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">${ICON[name]}</svg>` : "";
  const links = [
    `<a href="mailto:${P.email}">${icon("mail")}<span>${P.email}</span></a>`,
    ...Object.entries(P.links || {}).filter(([, url]) => url)
      .map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener">${icon(key)}<span>${LINKS[key] || key}</span></a>`),
  ].join("");

  $("#intro").innerHTML = `
    ${P.photo ? `<img class="portrait" src="${P.photo}" alt="Photo of ${P.name}" width="150" height="188">` : "<div></div>"}
    <div>
      <h1>${P.name}</h1>
      <p class="intro-role">${list(P.affiliation, (a) => `<span>${a}</span>`)}</p>
      ${P.location ? `<p class="intro-place">${P.location}${P.timezone ? ` · <time class="clock" data-tz="${P.timezone}"></time>` : ""}</p>` : ""}
      <p class="intro-links">${links}</p>
      ${P.cv ? `<p class="intro-cv">
        <a class="btn-cv" href="${P.cv}" target="_blank" rel="noopener">View CV</a>
        <a href="${P.cv}" download>Download PDF</a>
      </p>` : ""}
    </div>`;

  /* ---------- Compact profile shown beside the text after scrolling ---------- */
  const mini = document.createElement("aside");
  mini.className = "mini";
  mini.setAttribute("aria-label", "Profile");
  mini.innerHTML = `
    ${P.photo ? `<img src="${P.photo}" alt="" width="96" height="120">` : ""}
    <p class="mini-name">${P.name}</p>
    <p class="mini-role">${P.miniRole || "Research Assistant, COSMOS Lab, VinUniversity"}</p>
    <p class="intro-links">${links}</p>
    ${P.cv ? `<a class="btn-cv" href="${P.cv}" target="_blank" rel="noopener">View CV</a>` : ""}`;
  document.body.appendChild(mini);
  // Show it once the full introduction has scrolled out of view.
  const intro = $("#intro");
  const updateMini = () => {
    document.documentElement.classList.toggle("show-mini", intro.getBoundingClientRect().bottom < 0);
  };
  window.addEventListener("scroll", updateMini, { passive: true });
  window.addEventListener("resize", updateMini);
  updateMini();

  /* ---------- Sections ---------- */
  const section = (id, title, body) => body
    ? `<section class="section" id="${id}"><h2>${title}</h2>${body}</section>` : "";

  // An education or training entry: institution and dates, then degree and place.
  const entry = (e) => `
    <div class="edu">
      <div class="edu-row"><span class="edu-inst">${e.institution}</span><span class="edu-when">${e.when || ""}</span></div>
      <div class="edu-row"><span class="edu-degree">${e.degree}</span><span class="edu-where">${e.where || ""}</span></div>
      ${list(e.lines, (l) => `<p class="edu-line">${l}</p>`)}
      ${has(e.fields) ? `<dl class="edu-fields">${list(e.fields, ([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)}</dl>` : ""}
    </div>`;

  const edu = (S.education && S.education.entries) || [];
  const educationBody = (has(edu) ? list(edu, entry) : "") +
    (has(S.training) ? `<h3>Training</h3>${list(S.training, entry)}` : "");

  const skillsBody = has(S.skills) ? `<dl class="rows">${list(S.skills, (s) =>
    `<dt>${s.group}</dt><dd>${s.items.join(", ")}</dd>`)}</dl>` : "";

  const honorsBody = has(S.honors) ? `<ul class="dated">${list(S.honors, (h) => `
    <li><span class="when">${h.when || ""}</span><span><span class="h-title">${h.title}</span>, ${h.org}.${h.desc ? ` <span class="where">${h.desc}</span>` : ""}</span></li>`)}
    </ul>` : "";

  const languagesBody = has(S.languages) ? `<dl class="rows">${list(S.languages, (l) =>
    `<dt>${l.name}</dt><dd>${l.level}</dd>`)}</dl>` : "";

  $("#sections").innerHTML = [
    `<div class="bio" id="about">${list(H.bio, (p) => `<p>${p}</p>`)}</div>`,
    section("education", "Education and Training", educationBody),
    section("skills", "Technical Skills", skillsBody),
    section("honors", "Honors &amp; Awards", honorsBody),
    section("languages", "Languages", languagesBody),
    section("contact", "Contact", C.text ? `
      ${C.title ? `<p class="contact-title">${C.title}</p>` : ""}
      <p>${C.text}</p>
      <p class="contact-email">
        <a href="mailto:${P.email}">${P.email}</a>
        <button class="btn-copy" type="button" data-copy="${P.email}">Copy email</button>
      </p>` : ""),
  ].join("");

  /* ---------- Local time next to the place ---------- */
  const clock = $(".clock");
  if (clock) {
    const tz = clock.dataset.tz;
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "shortOffset" });
    const tick = () => {
      const parts = fmt.formatToParts(new Date());
      const get = (type) => (parts.find((x) => x.type === type) || {}).value || "";
      clock.textContent = `${get("hour")}:${get("minute")} ${get("timeZoneName")}`;
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- Copy email ---------- */
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
    } catch (err) {
      btn.textContent = "Copy failed";
    }
    setTimeout(() => { btn.textContent = label; }, 1600);
  });

  // The content is drawn after the browser tried to jump to #hash, so jump again.
  if (location.hash.length > 1 && location.hash !== "#cv") {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
})();
