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
  const links = [
    `<a href="mailto:${P.email}">${P.email}</a>`,
    ...Object.entries(P.links || {}).filter(([, url]) => url)
      .map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener"><span>${LINKS[key] || key}</span></a>`),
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
