/* ==========================================================================
   static-figures.js: the figures in the notes are shown as still pictures.
   Every figure script already draws a single final frame when the reader
   prefers reduced motion, so this file reports that preference to them.
   Load it before the figure scripts. Controls are hidden in notes.css.
   ========================================================================== */
(() => {
  "use strict";
  const original = window.matchMedia && window.matchMedia.bind(window);
  if (!original) return;
  const still = (query) => ({
    matches: true, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; },
  });
  window.matchMedia = (query) => (/prefers-reduced-motion/.test(query) ? still(query) : original(query));
})();
