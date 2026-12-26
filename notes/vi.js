/* Interactive figures for the variational inequality notes.
   Each <figure data-vi="type"> holds a canvas, controls with data-key,
   optional Play/Reset buttons (data-action) and a status line (data-status). */
(() => {
  "use strict";

  const { makePlot, loop, reducedMotion } = window.NotePlots;

  /* ---------- Small vector helpers ---------- */
  const add = ([x, y], [u, v]) => [x + u, y + v];
  const scale = ([x, y], a) => [a * x, a * y];
  const sub = (a, b) => add(a, scale(b, -1));
  const inner = ([x, y], [u, v]) => x * u + y * v;
  const length = ([x, y]) => Math.hypot(x, y);
  const unit = (z) => scale(z, 1 / (length(z) || 1));
  const rotate = ([x, y]) => [-y, x];
  const projectDisk = (z) => scale(z, 1 / Math.max(1, length(z)));
  const clip = (x, low = 0, high = 1) => Math.max(low, Math.min(high, x));
  const fixed = (x, digits = 2) => (Math.abs(x) < 0.5 * 10 ** -digits ? 0 : x).toFixed(digits).replace("-", "−");
  const pair = (z, digits = 2) => `(${z.map((n) => fixed(n, digits)).join(", ")})`;
  const superscript = (n) => String(n).replace(/-/g, "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
  const power = (n) => (n === 0 ? "1" : `10${superscript(n)}`);
  const lerp = (a, b, t) => add(a, scale(sub(b, a), t));

  /* ---------- Part 1: the VI condition on the unit disk ---------- */
  const center = [1.55, 0.55];
  const solutionAngle = Math.atan2(center[1], center[0]) * 180 / Math.PI;

  function geometry(plot, { angle }) {
    const { ink, fill, clipped, halfPlane, path, circle, arrow, dot, ring, text, view } = plot;
    const snapped = Math.abs(angle - solutionAngle) < 1.5 ? solutionAngle : angle;
    const radians = snapped * Math.PI / 180;
    const x = [Math.cos(radians), Math.sin(radians)];
    const value = sub(x, center);
    const direction = unit(value);
    const worst = scale(direction, -1);
    const minimum = -length(value) - inner(value, x);
    const solved = minimum > -5e-4;

    fill(halfPlane(value, x), ink.thirdSoft);
    circle([0, 0], 1, ink.main, ink.mainSoft);
    clipped({ center: [0, 0], radius: 1 }, () => fill(halfPlane(scale(value, -1), x), ink.accentSoft));
    const tangent = scale(rotate(direction), 4);
    path([sub(x, tangent), add(x, tangent)], ink.third, 1.4, [6, 5]);

    dot(center, ink.muted, 3.5);
    text(center, "b", { color: ink.muted, dx: 8, dy: -8 });
    if (!solved) {
      ring(unit(center), ink.accent, 6, 1.6);
      text(unit(center), "x⋆", { color: ink.accent, dx: 10, dy: 10 });
      arrow(x, worst, ink.accent, 1.8);
      dot(worst, ink.accent, 4);
      text(worst, "worst y", { color: ink.accent, dx: -12, dy: worst[1] > 0 ? -14 : 16, align: "right" });
    }
    const tip = add(x, scale(direction, 0.6));
    arrow(x, tip, ink.accent, 2.4);
    text(add(tip, scale(direction, 0.2)), "F(x)", { color: ink.accent, align: "center" });
    dot(x, ink.text, 5);
    text(x, solved ? "x = x⋆" : "x", { dx: 9, dy: x[1] >= 0 ? -13 : 15 });
    text([0, -0.72], "C", { color: ink.main, size: 15, align: "center" });
    // Put the half-plane label in the visible corner of the half-plane farthest from x.
    const corners = [[view[0], view[3], "left", 14], [view[1], view[3], "right", 14], [view[0], view[2], "left", -14], [view[1], view[2], "right", -14]];
    const [cx, cy, side, offset] = corners
      .filter(([u, w]) => inner(value, sub([u, w], x)) >= 0)
      .sort((m, n) => length(sub([n[0], n[1]], x)) - length(sub([m[0], m[1]], x)))[0];
    const spot = [cx, cy];
    text(spot, "⟨F(x), y − x⟩ ≥ 0", { color: ink.third, align: side, dx: side === "left" ? 10 : -10, dy: offset, size: 12.5 });

    return `Smallest value of ⟨F(x), y − x⟩ over y ∈ C: ${fixed(minimum, 3)} · ${solved ? "x solves the VI" : "x is not a solution"}`;
  }

  function projection(plot, { z1 }) {
    const { ink, fill, halfPlane, path, circle, arrow, dot, text, angleArc, textAt } = plot;
    const z = [z1, 0.65];
    const p = projectDisk(z);
    const y = [-0.4, -0.3];
    const normal = sub(z, p);
    const displacement = sub(y, p);
    const outside = length(z) > 1 + 1e-9;
    const product = inner(normal, displacement);

    if (outside) fill(halfPlane(scale(normal, -1), p), ink.thirdSoft);
    circle([0, 0], 1, ink.main, ink.mainSoft);
    text([-0.9, -0.95], "C", { color: ink.main, size: 15 });
    if (outside) {
      const tangent = scale(rotate(unit(p)), 3);
      path([sub(p, tangent), add(p, tangent)], ink.third, 1.4, [6, 5]);
      const degrees = Math.acos(clip(product / (length(normal) * length(displacement)), -1, 1)) * 180 / Math.PI;
      if (length(normal) > 0.08) {
        const spot = angleArc(p, normal, displacement, 20, ink.muted, 1.3);
        textAt(spot, `${degrees.toFixed(0)}°`, ink.text2);
      }
      arrow(p, z, ink.accent, 2.4);
      dot(z, ink.accent, 5);
      text(z, "z", { color: ink.accent, dx: 9, dy: -10 });
      text(lerp(p, z, 0.55), "z − p", { color: ink.accent, dx: 6, dy: 14 });
    }
    arrow(p, y, ink.third, 2.2);
    dot(y, ink.third, 4.5);
    text(y, "y", { color: ink.third, dx: -12, dy: 10, align: "right" });
    dot(p, ink.text, 5);
    text(p, outside ? "p" : "p = z", { dx: outside ? -10 : 10, dy: outside ? -16 : -12, align: outside ? "right" : "left" });
    if (outside) text(scale(unit(p), -1.38), "⟨z − p, y − p⟩ ≤ 0", { color: ink.third, align: "center", size: 12.5 });

    return outside
      ? `p = ${pair(p)} · ⟨z − p, y − p⟩ = ${fixed(product, 3)} ≤ 0`
      : `z lies in C, so p = z and z − p = 0`;
  }

  function operator(plot, { a }) {
    const { ink, fill, path, arrow, dot, text, angleArc, textAt, view } = plot;
    const d = [1, 0];
    const e = [a, 1];
    fill([[0, view[2]], [view[1], view[2]], [view[1], view[3]], [0, view[3]]], ink.accentSoft);
    path([[view[0], 0], [view[1], 0]], ink.border, 1.2);
    path([[0, view[2]], [0, view[3]]], ink.border, 1.2);
    text([view[1], view[3]], "monotone side: ⟨e, d⟩ ≥ 0", { color: ink.accent, dx: -8, dy: 14, align: "right", size: 12.5 });

    path([e, [a, 0]], ink.muted, 1.2, [4, 4]);
    if (Math.abs(a) > 0.02) {
      path([[0, 0], [a, 0]], ink.main, 5);
      text([a / 2, 0], `⟨e, d⟩ = ${fixed(a)}`, { color: ink.main, align: "center", dy: 18 });
    }
    const spot = angleArc([0, 0], d, e, 26, ink.muted, 1.3);
    textAt(spot, `${(Math.atan2(1, a) * 180 / Math.PI).toFixed(0)}°`, ink.text2);
    arrow([0, 0], d, ink.third, 2.4);
    arrow([0, 0], e, ink.accent, 2.4);
    dot([0, 0], ink.text, 3.5);
    text(d, "d", { color: ink.third, dx: 8, dy: -10 });
    text(e, "e", { color: ink.accent, dx: a < 0 ? -10 : 10, dy: -6, align: a < 0 ? "right" : "left" });

    let verdict = "monotone, 1-Lipschitz, not cocoercive";
    if (a > 0) verdict = `${fixed(a)}-strongly monotone, ${fixed(a / (1 + a * a), 3)}-cocoercive`;
    if (a < 0) verdict = "not monotone";
    return `⟨e, d⟩ = ${fixed(a)} · ‖e‖ = ${fixed(Math.hypot(a, 1), 3)} · F = aI + R is ${verdict}`;
  }

  /* ---------- Part 2: equivalent formulations ---------- */
  function optimization(plot, { c1 }) {
    const { ink, fill, path, circle, arrow, dot, ring, text, view } = plot;
    const c = [c1, 0.4];
    const optimum = [Math.min(0, c1), 0.4];
    fill([[view[0], view[2]], [0, view[2]], [0, view[3]], [view[0], view[3]]], ink.mainSoft);
    path([[0, view[2]], [0, view[3]]], ink.main, 2);
    text([view[0], view[3]], "C = {x : x₁ ≤ 0}", { color: ink.main, dx: 10, dy: 14 });
    for (const radius of [0.3, 0.6, 0.9, 1.2, 1.5]) circle(c, radius, ink.border);
    if (c1 > 0.02) {
      ctxCircle(plot, c, c1, ink.accent);
      arrow(optimum, c, ink.third, 2.4);
      text(lerp(optimum, c, 0.5), "−∇f(x⋆)", { color: ink.third, align: "center", dy: -14 });
    }
    dot(c, ink.muted, 4);
    text(c, "c", { color: ink.muted, dx: 8, dy: 14 });
    ring(optimum, ink.accent, 7);
    dot(optimum, ink.accent, 4);
    text(optimum, c1 <= 0 ? "x⋆ = c" : "x⋆", { color: ink.accent, dx: -10, dy: -14, align: "right" });
    const eta = Math.max(0, c1);
    return `x⋆ = ${pair(optimum)} · ∇f(x⋆) = ${pair(sub(optimum, c))} · multiplier η = ${fixed(eta)}${eta > 0 ? " (constraint active)" : " (constraint inactive)"}`;
  }

  // A highlighted level circle (thicker than the plain ones).
  function ctxCircle(plot, point, radius, stroke) {
    const { ctx, coords, xScale } = plot;
    ctx.beginPath();
    ctx.arc(...coords(point), radius * xScale, 0, 2 * Math.PI);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function fixedPoint(plot, { x, step }) {
    const { ink, grid, rect, path, dot, ring, text } = plot;
    const intercept = 0.8 * step;
    const slope = 1 - 2 * step;
    const raw = (value) => intercept + slope * value;
    const map = (value) => clip(raw(value));
    const t = map(x);
    grid({
      xticks: [[0, "0"], [0.4, "0.4"], [1, "1"]],
      yticks: [[-0.5, "−0.5"], [0, "0"], [0.4, "0.4"], [1, "1"]],
      xLabel: "x",
    });
    rect(0, 1, 0, 1, ink.mainSoft);
    path([[0, 0], [1, 1]], ink.muted, 1.3);
    const rawEnds = [[0, raw(0)], [1, raw(1)]].map(([u, v]) => [u, clip(v, -0.75, 1.22)]);
    path(rawEnds, ink.third, 1.6, [6, 5]);
    const curve = Array.from({ length: 201 }, (_, i) => [i / 200, map(i / 200)]);
    path(curve, ink.main, 3);
    path([[x, x], [x, t]], ink.accent, 3.5);
    dot([x, x], ink.accent, 3.5);
    dot([x, t], ink.accent, 3.5);
    ring([0.4, 0.4], ink.text, 7);
    dot([0.4, 0.4], ink.text, 3.5);

    text([0.97, 0.97], "y = x", { color: ink.muted, align: "right", dy: -14 });
    text([0.04, map(0.04)], "Tλ(x)", { color: ink.main, dy: map(0.04) > 0.9 ? 16 : -14 });
    const rawLabelX = slope < 0 ? 0.82 : 0.6;
    text([rawLabelX, clip(raw(rawLabelX), -0.7, 1.2)], "x − λF(x)", { color: ink.third, dx: 8, dy: slope < 0 ? -12 : 14 });
    if (Math.abs(x - t) > 0.04) text([x, (x + t) / 2], "rλ(x)", { color: ink.accent, dx: x > 0.7 ? -10 : 10, align: x > 0.7 ? "right" : "left" });
    text([0.4, 0.4], "x⋆", { dx: 10, dy: 14 });

    return `Tλ(x) = ${fixed(t, 3)} · rλ(x) = x − Tλ(x) = ${fixed(x - t, 3)}`;
  }

  // Alternating best responses for the two-player game.
  function bestResponsePath(a, steps) {
    const first = (x2) => clip(a + 0.4 * x2);
    const second = (x1) => clip(0.2 + 0.5 * x1);
    const points = [[0.95, 0.95]];
    for (let k = 0; k < steps; k++) {
      const [x1, x2] = points[k];
      points.push(k % 2 === 0 ? [first(x2), x2] : [x1, second(x1)]);
    }
    return points;
  }

  function nash(plot, { a, steps }) {
    const { ink, grid, rect, path, dot, ring, text, arrow } = plot;
    const solution = [clip((a + 0.08) / 0.8), 0];
    solution[1] = 0.2 + 0.5 * solution[0];
    grid({ xticks: [[0, "0"], [0.5, "0.5"], [1, "1"]], yticks: [[0, "0"], [0.5, "0.5"], [1, "1"]], xLabel: "x₁", yLabel: "x₂" });
    rect(0, 1, 0, 1, ink.mainSoft);
    const first = Array.from({ length: 101 }, (_, i) => [clip(a + 0.4 * i / 100), i / 100]);
    path(first, ink.accent, 2.6);
    path([[0, 0.2], [1, 0.7]], ink.third, 2.6);
    text([clip(a + 0.36), 0.9], "player 1 best response", { color: ink.accent, dx: clip(a + 0.36) > 0.6 ? -10 : 10, align: clip(a + 0.36) > 0.6 ? "right" : "left" });
    text([1, 0.7], "player 2 best response", { color: ink.third, dx: -4, dy: 16, align: "right" });

    const whole = Math.floor(steps);
    const points = bestResponsePath(a, Math.ceil(steps));
    const shown = points.slice(0, whole + 1);
    if (steps > whole) shown.push(lerp(points[whole], points[whole + 1], steps - whole));
    if (shown.length > 1) {
      for (let k = 1; k < shown.length; k++) {
        arrow(shown[k - 1], shown[k], ink.text2, 1.5, 7);
      }
    }
    dot(points[0], ink.text2, 3.5);
    text(points[0], "start", { color: ink.muted, dx: -8, dy: -12, align: "right" });
    ring(solution, ink.text, 7.5);
    dot(solution, ink.text, 4);
    text(solution, "Nash", { dx: 12, dy: 14 });
    const current = shown[shown.length - 1];
    return `Nash equilibrium (x₁⋆, x₂⋆) = ${pair(solution, 3)} · after ${whole} best responses: ${pair(current, 3)}`;
  }

  function saddle(plot, { u, v }) {
    const { ink, fill, path, arrow, dot, ring, text, view } = plot;
    const [x0, x1, y0, y1] = view;
    fill([[x0, 0], [0, 0], [0, y1], [x0, y1]], ink.mainSoft);
    fill([[0, y0], [x1, y0], [x1, 0], [0, 0]], ink.mainSoft);
    path([[x0, 0], [x1, 0]], ink.border, 1.2);
    path([[0, y0], [0, y1]], ink.border, 1.2);
    for (const level of [-0.9, -0.45, -0.15, 0.15, 0.45, 0.9]) {
      const start = Math.abs(level) / Math.min(y1, x1);
      const points = Array.from({ length: 60 }, (_, i) => {
        const s = start + (x1 - start) * i / 59;
        return [s, -level / s];
      });
      const color = level > 0 ? ink.main : ink.muted;
      path(points, color, 1.1);
      path(points.map((point) => scale(point, -1)), color, 1.1);
    }
    text([x0, y1], "ℒ > 0", { color: ink.main, dx: 10, dy: 14 });
    text([x1, y1], "ℒ < 0", { color: ink.muted, dx: -10, dy: 14, align: "right" });
    text([x1, 0], "u", { color: ink.muted, dx: -8, dy: -12, align: "right" });
    text([0, y1], "v", { color: ink.muted, dx: 10, dy: 12 });

    const point = [u, v];
    const atSaddle = Math.abs(u) < 1e-9 && Math.abs(v) < 1e-9;
    ring([0, 0], ink.text, 7);
    if (!atSaddle) {
      arrow(point, [u + v, v], ink.accent, 2.4);
      arrow(point, [u, v - u], ink.third, 2.4);
      if (Math.abs(v) > 0.05) text([u + v, v], "descent in u", { color: ink.accent, dx: v > 0 ? 8 : -8, dy: -12, align: v > 0 ? "left" : "right" });
      if (Math.abs(u) > 0.05) text([u, v - u], "ascent in v", { color: ink.third, dx: 10, dy: u > 0 ? 12 : -12 });
      dot(point, ink.text, 5);
      text(point, "(u, v)", { dx: -10, dy: -14, align: "right" });
    }
    text([0, 0], "saddle", { dx: -12, dy: 18, align: "right" });
    return atSaddle ? "At the saddle (0, 0) both directions vanish"
      : `ℒ(u, v) = ${fixed(-u * v, 3)} · descent direction in u: ${fixed(v)} · ascent direction in v: ${fixed(-u)}`;
  }

  function complementarity(plot, { b }) {
    const { ink, path, dot, ring, text, view } = plot;
    const solution = [Math.max(0, -b), Math.max(0, b)];
    const [x0, x1, y0, y1] = view;
    path([[x0, 0], [x1, 0]], ink.border, 1.2);
    path([[0, y0], [0, y1]], ink.border, 1.2);
    path([[0, 1.45], [0, 0], [1.45, 0]], ink.main, 4.5);
    text([0, 1.35], "x = 0, w ≥ 0", { color: ink.main, dx: 12 });
    text([1.45, 0], "w = 0, x ≥ 0", { color: ink.main, dy: 16, align: "right" });
    const low = Math.max(x0, y0 - b);
    const high = Math.min(x1, y1 - b);
    path([[low, low + b], [high, high + b]], ink.accent, 2.4);
    text([high, high + b], "w = x + b", { color: ink.accent, dx: -10, dy: 14, align: "right" });
    ring(solution, ink.text, 8);
    dot(solution, ink.text, 4.5);
    text(solution, "(x⋆, w⋆)", { dx: b > 0 ? 12 : -10, dy: b > 0 ? 0 : -16, align: b > 0 ? "left" : "right" });
    text([x1, 0], "x", { color: ink.muted, dx: -6, dy: 14, align: "right" });
    text([0, y1], "w", { color: ink.muted, dx: -12, dy: 8, align: "right" });
    const which = b > 0 ? "x⋆ = 0 and w⋆ > 0" : b < 0 ? "x⋆ > 0 and w⋆ = 0" : "both are zero";
    return `(x⋆, w⋆) = ${pair(solution)} · ${which}`;
  }

  /* ---------- Part 3: classical methods ---------- */
  const shift = [-1.5, -1.5];
  const field = (p) => add(rotate(p), shift);
  const diskSolution = (() => {
    let x = [1, 0];
    for (let k = 0; k < 4000; k++) x = projectDisk(sub(x, scale(field(x), 0.2)));
    return x;
  })();

  function steps(plot, { step, method }) {
    const { ink, circle, arrow, path, dot, ring, text } = plot;
    const narrow = plot.width < 480;
    const x = [-0.2, 0.1];
    const forward = sub(x, scale(field(x), step));
    const y = projectDisk(forward);
    circle([0, 0], 1, ink.main, ink.mainSoft);
    text([-0.95, -0.95], "C", { color: ink.main, size: 15 });
    ring(diskSolution, ink.muted, 6, 1.4);
    text(diskSolution, "x⋆", { color: ink.muted, dx: 10, dy: 4 });

    arrow(x, forward, ink.accent, 2.2);
    if (length(forward) > 1) {
      path([forward, y], ink.muted, 1.6, [5, 4]);
      dot(forward, ink.accent, 4);
      text(forward, narrow ? "zₖ" : "zₖ = xₖ − λF(xₖ)", { color: ink.accent, dx: 10, dy: -4 });
    }
    let next = y;
    if (method === "extra") {
      const corrected = sub(x, scale(field(y), step));
      next = projectDisk(corrected);
      arrow(x, corrected, ink.third, 2.2);
      if (length(corrected) > 1) {
        path([corrected, next], ink.muted, 1.6, [5, 4]);
        dot(corrected, ink.third, 4);
        text(corrected, narrow ? "wₖ" : "wₖ = xₖ − λF(yₖ)", { color: ink.third, dx: 10, dy: 2 });
      }
    }
    if (method === "tseng") {
      next = add(y, scale(sub(field(x), field(y)), step));
      arrow(y, next, ink.third, 2.2);
      text(lerp(y, next, 0.5), narrow ? "correction" : "λ(F(xₖ) − F(yₖ))", { color: ink.third, dx: 10, dy: 6 });
    }
    dot(x, ink.text, 5);
    text(x, "xₖ", { dx: -10, dy: 14, align: "right" });
    dot(y, ink.text, 5);
    text(y, method === "projected" ? "yₖ = xₖ₊₁" : "yₖ", { dx: -10, dy: -12, align: "right" });
    if (method !== "projected") {
      ring(next, ink.main, 7.5, 2.2);
      dot(next, ink.main, 4);
      text(next, "xₖ₊₁", { color: ink.main, dx: 10, dy: 14 });
    }
    const inside = length(next) <= 1 + 1e-12;
    return `yₖ = ${pair(y)} · xₖ₊₁ = ${pair(next)} · ${inside ? "xₖ₊₁ ∈ C" : `xₖ₊₁ ∉ C (‖xₖ₊₁‖ = ${fixed(length(next), 3)})`}`;
  }

  const methodNames = ["Projection", "Extragradient = Tseng", "Proximal point"];

  function iteratePaths({ step, operator: choice }, count = 16) {
    const linear = choice === "rotation" ? rotate : (x) => x;
    const forward = (x) => sub(x, scale(linear(x), step));
    const extra = (x) => sub(x, scale(linear(forward(x)), step));
    const proximal = choice === "rotation"
      ? (x) => scale(forward(x), 1 / (1 + step * step))
      : (x) => scale(x, 1 / (1 + step));
    return [forward, extra, proximal].map((update) => {
      const points = [[1, 0]];
      for (let k = 0; k < count; k++) points.push(update(points[k]));
      return points;
    });
  }

  function partial(points, k) {
    const whole = Math.floor(k);
    const shown = points.slice(0, whole + 1);
    if (k > whole && whole + 1 < points.length) shown.push(lerp(points[whole], points[whole + 1], k - whole));
    return shown;
  }

  function trajectoryBounds(state) {
    if (state.view === "distance") {
      const logs = iteratePaths(state).flat().map((p) => Math.log10(Math.max(length(p), 1e-12)));
      const low = Math.min(-1, Math.floor(Math.min(...logs)));
      const high = Math.max(1, Math.ceil(Math.max(...logs)));
      return [0, 16, low, high];
    }
    const radius = Math.max(...iteratePaths(state).flat().map(length));
    const span = Math.min(2.1, Math.max(1.2, radius * 1.08));
    return [-span, span, -span, span];
  }

  function trajectories(plot, state) {
    const { ink, path, dot, ring, text, circle, grid, view } = plot;
    const colors = [ink.accent, ink.main, ink.third];
    const paths = iteratePaths(state);
    const k = state.k;
    if (state.view === "distance") {
      const [, , low, high] = trajectoryBounds(state);
      const stepTick = Math.max(1, Math.ceil((high - low) / 5));
      const yticks = [];
      for (let t = high; t >= low; t -= stepTick) yticks.push([t, power(t)]);
      grid({ xticks: [0, 4, 8, 12, 16].map((n) => [n, String(n)]), yticks, xLabel: "iteration k", yLabel: "‖xₖ − x⋆‖ (log scale)" });
      const ends = [];
      paths.forEach((points, index) => {
        const series = points.map((p, n) => [n, Math.max(low, Math.log10(Math.max(length(p), 1e-12)))]);
        const shown = partial(series, k);
        path(shown, colors[index], 2.4, index === 1 ? [7, 5] : false);
        series.slice(0, Math.floor(k) + 1).forEach((p) => dot(p, colors[index], 2.6));
        ends.push([shown[shown.length - 1], index]);
      });
      // Direct labels at the current end of each curve, spread apart vertically.
      const placed = ends.map(([p, index]) => ({ p, index, y: plot.coords(p)[1] })).sort((m, n) => m.y - n.y);
      for (let i = 1; i < placed.length; i++) placed[i].y = Math.max(placed[i].y, placed[i - 1].y + 16);
      for (const { p, index, y } of placed) {
        const [px] = plot.coords(p);
        const right = px > plot.width - 150;
        plot.textAt([right ? px - 70 : px + 75, y - 10], methodNames[index], colors[index], 12.5);
      }
    } else {
      path([[view[0], 0], [view[1], 0]], ink.border, 1.2);
      path([[0, view[2]], [0, view[3]]], ink.border, 1.2);
      circle([0, 0], 1, ink.border);
      paths.forEach((points, index) => {
        const shown = partial(points, k);
        path(shown, colors[index], 2.2, index === 1 ? [7, 5] : false);
        points.slice(1, Math.floor(k) + 1).forEach((p) => dot(p, colors[index], 2.6));
        dot(shown[shown.length - 1], colors[index], 5);
      });
      ring([0, 0], ink.text, 6);
      text([0, 0], "x⋆", { dx: 9, dy: 14 });
      const escaped = paths.some((points) => partial(points, k).some((p) => Math.abs(p[0]) > view[1] || Math.abs(p[1]) > view[3]));
      if (escaped) text([view[0], view[3]], "some iterates leave the frame", { color: ink.muted, dx: 10, dy: 14, size: 12 });
      dot([1, 0], ink.text, 3);
      text([1, 0], "x₀", { color: ink.muted, dx: 8, dy: -10 });
    }
    const n = Math.floor(k);
    return `After ${n} step${n === 1 ? "" : "s"}: ${paths.map((points, i) =>
      `${methodNames[i]} ${length(points[n]).toPrecision(3)}`).join(" · ")}`;
  }

  /* ---------- Residuals and error bounds ---------- */
  function residualScale(plot, { tau, logx }) {
    const { ink, grid, path, dot, text } = plot;
    const top = 0.5;
    const bottom = -11;
    grid({
      xticks: [-3, -2, -1, 0].map((n) => [n, power(n)]),
      yticks: [0, -2, -4, -6, -8, -10].map((n) => [n, power(n)]),
      xLabel: "distance |x − x⋆| (log scale)",
      yLabel: "size (log scale)",
    });
    const t = Math.log10(tau);
    const curves = [
      { f: (s) => s, color: ink.main, name: "distance", dash: false },
      { f: (s) => t + Math.log10(0.25) + s, color: ink.third, name: "residual, F(x) = x/4", dash: false },
      { f: (s) => t + 3 * s, color: ink.accent, name: "residual, F(x) = x³", dash: false },
    ];
    for (const curve of curves) {
      const points = [];
      for (let s = -3; s <= 0.0001; s += 0.05) {
        const value = curve.f(s);
        if (value >= bottom && value <= top) points.push([s, value]);
      }
      if (points.length > 1) path(points, curve.color, curve === curves[0] ? 2 : 2.6, curve.dash);
    }
    text([0, 0], "distance", { color: ink.main, dx: -6, dy: -14, align: "right" });
    text([-0.5, curves[1].f(-0.5)], "residual, F(x) = x/4", { color: ink.third, dy: 16, align: "center" });
    const cubicLabel = Math.max(-3, (bottom + 1.2 - t) / 3);
    text([cubicLabel, curves[2].f(cubicLabel)], "residual, F(x) = x³", { color: ink.accent, dx: 10, dy: 6 });

    const x = logx;
    path([[x, curves[0].f(x)], [x, Math.max(bottom, curves[2].f(x))]], ink.muted, 1.2, [4, 4]);
    for (const curve of curves) {
      const value = curve.f(x);
      if (value >= bottom) dot([x, value], curve.color, 5);
    }
    const distance = 10 ** x;
    return `|x| = ${distance.toPrecision(3)} · ratio distance / residual: ${fixed(4 / tau, 2)} for x/4, ${(1 / (tau * distance * distance)).toPrecision(3)} for x³`;
  }

  function conditioning(plot, { mu, angle }) {
    const { ink, circle, path, arrow, dot, text, view } = plot;
    const bearing = angle * Math.PI / 180;
    const x = [Math.cos(bearing), Math.sin(bearing)];
    const r = [mu * x[0], x[1]];
    path([[view[0], 0], [view[1], 0]], ink.border, 1.2);
    path([[0, view[2]], [0, view[3]]], ink.border, 1.2);
    circle([0, 0], 1, ink.main);
    const image = Array.from({ length: 121 }, (_, i) => {
      const phase = i * Math.PI / 60;
      return [mu * Math.cos(phase), Math.sin(phase)];
    });
    path(image, ink.third, 2, [6, 4]);
    text([-0.72, -0.72], "‖x‖ = 1", { color: ink.main, align: "right", dx: -6 });
    text([mu, -0.15], "r₁ of the unit points", { color: ink.third, dx: 8 });
    arrow([0, 0], x, ink.main, 2.4);
    arrow([0, 0], r, ink.third, 2.4);
    dot(x, ink.main, 4.5);
    dot(r, ink.third, 4);
    if (length(sub(x, r)) < 0.12) {
      text(x, "x = r₁(x)", { dx: 10, dy: -12 });
    } else {
      text(x, "x", { color: ink.main, dx: 10, dy: -12 });
      text(r, "r₁(x)", { color: ink.third, dx: -10, dy: 16, align: "right" });
    }
    const residual = length(r);
    return `Distance = 1 · ‖r₁(x)‖ = ${fixed(residual, 3)} · bound ‖r₁(x)‖/μ = ${fixed(residual / mu, 3)}`;
  }

  /* ---------- Registry ---------- */
  const plane = [-1.75, 1.75, -1.2, 1.2];
  const specs = {
    geometry: { bounds: [-1.3, 2.2, -1.25, 1.25], draw: geometry },
    projection: { bounds: plane, draw: projection },
    operator: { bounds: [-0.95, 1.65, -0.35, 1.2], draw: operator },
    optimization: { bounds: [-1.8, 1.8, -1.15, 1.35], draw: optimization },
    "fixed-point": {
      bounds: [0, 1, -0.75, 1.22], draw: fixedPoint,
      options: { equalUnits: false, padding: [52, 18, 18, 54] },
    },
    nash: {
      bounds: [0, 1, 0, 1], draw: nash,
      options: { padding: [44, 18, 22, 52] },
      animate: { key: "steps", rate: 1.6, autoplay: true },
    },
    saddle: { bounds: [-1.55, 1.55, -1.15, 1.15], draw: saddle },
    complementarity: { bounds: [-0.3, 1.6, -0.3, 1.55], draw: complementarity },
    steps: { bounds: [-1.2, 2.6, -1.2, 1.8], draw: steps },
    trajectories: {
      bounds: trajectoryBounds, draw: trajectories,
      options: (state) => (state.view === "distance" ? { equalUnits: false, padding: [52, 150, 30, 54] } : undefined),
      animate: { key: "k", rate: 3, autoplay: true },
    },
    "residual-scale": {
      bounds: [-3, 0, -11, 0.5], draw: residualScale,
      options: { equalUnits: false, padding: [52, 18, 30, 54] },
    },
    conditioning: { bounds: [-1.25, 1.25, -1.2, 1.2], draw: conditioning },
  };

  function formatValue(input) {
    const value = input.valueAsNumber;
    if (input.dataset.format === "pow10") return (10 ** value).toPrecision(2);
    const digits = input.dataset.digits !== undefined
      ? Number(input.dataset.digits)
      : (input.step && input.step !== "1" && input.step !== "any" ? Math.max(0, -Math.floor(Math.log10(Number(input.step)))) : 0);
    return value.toFixed(digits).replace("-", "−") + (input.dataset.unit || "");
  }

  for (const figure of document.querySelectorAll("[data-vi]")) {
    const spec = specs[figure.dataset.vi];
    if (!spec) continue;
    const canvas = figure.querySelector("canvas");
    const controls = [...figure.querySelectorAll("[data-key]")];
    const status = figure.querySelector("[data-status]");
    const playButton = figure.querySelector('[data-action="play"]');
    const resetButton = figure.querySelector('[data-action="reset"]');
    const animated = spec.animate && controls.find((c) => c.dataset.key === spec.animate.key);
    let time = animated ? animated.valueAsNumber : 0;

    const read = () => {
      const state = {};
      for (const control of controls) {
        state[control.dataset.key] = control.type === "range" ? control.valueAsNumber : control.value;
        const readout = control.parentElement.querySelector(".vi-value");
        if (readout) readout.textContent = formatValue(control);
      }
      if (animated) state[spec.animate.key] = time;
      return state;
    };

    const draw = () => {
      const state = read();
      const bounds = typeof spec.bounds === "function" ? spec.bounds(state) : spec.bounds;
      const options = typeof spec.options === "function" ? spec.options(state) : spec.options;
      const plot = makePlot(canvas, bounds, options);
      if (!plot) return;
      const summary = spec.draw(plot, state);
      if (status && status.textContent !== summary) status.textContent = summary;
    };

    let player = null;
    if (animated) {
      const max = Number(animated.max);
      const min = Number(animated.min);
      player = loop(canvas, (dt) => {
        time = Math.min(max, time + spec.animate.rate * dt);
        animated.value = String(Math.floor(time + 1e-9));
        draw();
        return time < max;
      }, (on) => {
        if (!playButton) return;
        playButton.textContent = on ? "Pause" : "Play";
        playButton.classList.toggle("on", on);
      });
      animated.addEventListener("input", () => {
        player.pause();
        time = animated.valueAsNumber;
      });
      playButton?.addEventListener("click", () => {
        if (player.running) {
          player.pause();
          return;
        }
        if (time >= max) time = min;
        if (reducedMotion()) {
          time = max;
          animated.value = String(max);
          draw();
          return;
        }
        player.play();
      });
      resetButton?.addEventListener("click", () => {
        player.pause();
        time = min;
        animated.value = String(min);
        draw();
      });
      if (spec.animate.autoplay && !reducedMotion()) {
        time = min;
        animated.value = String(min);
        player.play();
      }
    }

    figure.addEventListener("input", (event) => {
      // Changing a parameter restarts the animation from its current position.
      if (animated && event.target !== animated && time >= Number(animated.max) && !reducedMotion()) {
        time = Number(animated.min);
        player.play();
      }
      draw();
    });
    window.addEventListener("themechange", draw);
    new ResizeObserver(draw).observe(canvas);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    draw();
  }
})();
