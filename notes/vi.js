/* Interactive mathematical diagrams for the variational inequality notes. */
(() => {
  "use strict";

  const add = ([x, y], [u, v]) => [x + u, y + v];
  const scale = ([x, y], a) => [a * x, a * y];
  const sub = (a, b) => add(a, scale(b, -1));
  const length = ([x, y]) => Math.hypot(x, y);
  const rotate = ([x, y]) => [-y, x];
  const projectDisk = (z) => scale(z, 1 / Math.max(1, length(z)));
  const clip = (x) => Math.max(0, Math.min(1, x));
  const pair = (z) => `(${z.map((n) => n.toFixed(2)).join(", ")})`;

  const { makePlot } = window.NotePlots;

  const plane = [-2.15, 2.15, -1.45, 1.45];
  const square = [-0.13, 1.12, -0.13, 1.12];

  function geometry(plot, [angle]) {
    const { ink, path, arrow, circle, dot, label, rect } = plot;
    const radians = angle * Math.PI / 180;
    const p = [1, 0];
    const y = [Math.cos(radians), Math.sin(radians)];
    rect(-2.15, 1, -1.45, 1.45, ink.shade);
    path([[1, -1.45], [1, 1.45]], ink.muted, 1, true);
    circle([0, 0], 1, ink.gold, ink.shade);
    arrow(p, y, ink.blue);
    arrow(p, [0, 0], ink.coral);
    dot(p, ink.text);
    dot(y, ink.blue);
    label(p, "x⋆");
    if (angle !== 0) label(y, "y", ink.blue, -14, -8);
    label([0, 0], "F(x⋆)", ink.coral, -13, 20);
    return `⟨F(x⋆), y − x⋆⟩ = ${(1 - y[0]).toFixed(3)}`;
  }

  function operator(plot, [a]) {
    const { ink, axes, path, label, arrow } = plot;
    axes("first coordinate", "second coordinate");
    const e = [a, 1];
    path([e, [a, 0]], ink.gold, 1.4, true);
    arrow([0, 0], [1, 0], ink.blue);
    arrow([0, 0], e, ink.coral);
    label([1, 0], "d", ink.blue, 6, 19);
    label(e, "e", ink.coral);
    const classification = a > 0 ? "Strongly monotone" : a === 0 ? "Monotone" : "Monotonicity fails";
    return `⟨e, d⟩ = ${a.toFixed(2)} · Angle = ${(Math.atan2(1, a) * 180 / Math.PI).toFixed(0)}° · ${classification}`;
  }

  function projection(plot, [firstCoordinate]) {
    const { ink, path, circle, dot, arrow, label } = plot;
    const z = [firstCoordinate, 0.65];
    const p = projectDisk(z);
    const y = [-0.4, -0.3];
    const normal = sub(z, p);
    const displacement = sub(y, p);
    const inner = normal[0] * displacement[0] + normal[1] * displacement[1];
    const outside = length(z) > 1;

    circle([0, 0], 1, ink.gold, ink.shade);
    if (outside) {
      const tangent = scale(rotate(p), 0.6);
      path([sub(p, tangent), add(p, tangent)], ink.muted, 1, true);
      arrow(p, z, ink.coral);
      dot(z, ink.coral);
      label(z, "z", ink.coral, 8, -9);
    }
    arrow(p, y, ink.blue);
    dot(y, ink.blue);
    dot(p, ink.text);
    label(y, "y", ink.blue, -14, 12);
    label(p, outside ? "p" : "p = z", ink.text, -28, -10);
    return `Projection p = ${pair(p)} · ⟨z − p, y − p⟩ = ${inner.toFixed(3)}`;
  }

  function optimization(plot, [a]) {
    const { ink, path, arrow, circle, dot, label, rect } = plot;
    const b = [a, 0];
    const optimum = [Math.min(0, a), 0];
    rect(-2.15, 0, -1.45, 1.45, ink.shade);
    path([[0, -1.45], [0, 1.45]], ink.muted);
    for (const radius of [0.25, 0.55, 0.85]) circle(b, radius, ink.border);
    if (a > 0) {
      circle(b, a, ink.gold);
      arrow(optimum, sub(optimum, b), ink.coral);
      label([0, 0], "∇f(x⋆)", ink.coral, -58, 22);
    }
    dot(b, ink.muted);
    dot(optimum, ink.gold);
    label(optimum, a <= 0 ? "x⋆ = b" : "x⋆", ink.gold);
    if (a > 0) label(b, "b", ink.muted);
    label([-2.1, 1.25], "x₁ ≤ 0", ink.gold);
    return `x⋆ = ${pair(optimum)} · ‖∇f(x⋆)‖ = ${Math.max(0, a).toFixed(2)}`;
  }

  function fixedPoint(plot, [x, step]) {
    const { ink, axes, path, dot, label } = plot;
    const intercept = 0.8 * step;
    const slope = 1 - 2 * step;
    const raw = (value) => intercept + slope * value;
    const t = clip(raw(x));
    const knots = [0, 1];
    if (slope !== 0) {
      knots.push(clip(-intercept / slope), clip((1 - intercept) / slope));
    }
    knots.sort((a, b) => a - b);

    axes("x", "value");
    path([[0, 1], [1, 1], [1, 0]], ink.border, 1);
    path([[0, 0], [1, 1]], ink.muted, 1.5, true);
    path([[0, raw(0)], [1, raw(1)]], ink.blue, 1.5, true);
    path(knots.map((value) => [value, clip(raw(value))]), ink.gold);
    path([[x, t], [x, x]], ink.coral, 3);
    dot([x, x], ink.coral, 3);
    dot([x, t], ink.coral, 3);
    dot([0.4, 0.4], ink.text);
    label([0.4, 0.4], "x⋆ = 0.4", ink.text, 8, 20);
    label([0, clip(raw(0))], "T(x)", ink.gold, 7, -9);
    label([0.68, 0.68], "diagonal", ink.muted);
    return `Raw step = ${raw(x).toFixed(3)} · Tλ(x) = ${t.toFixed(3)} · rλ(x) = ${(x - t).toFixed(3)}`;
  }

  function nash(plot, [a]) {
    const { ink, axes, path, label, dot, rect } = plot;
    const x = clip((a + 0.08) / 0.8);
    const y = 0.2 + 0.5 * x;
    axes();
    rect(0, 1, 0, 1, ink.shade);
    path([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], ink.border, 1);
    path([[a, 0], [clip(a + 0.4), clip((1 - a) / 0.4)], [clip(a + 0.4), 1]], ink.coral);
    path([[0, 0.2], [1, 0.7]], ink.gold);
    dot([x, y], ink.text);
    label([clip(a + 0.39), 0.98], "Best response 1", ink.coral, -103, -8);
    label([1, 0.7], "Best response 2", ink.gold, -104, -9);
    label([x, y], "Nash", ink.text, -39, 20);
    return `Nash equilibrium (x₁⋆, x₂⋆) = ${pair([x, y])}`;
  }

  function complementarity(plot, [b]) {
    const { ink, axes, path, label, dot } = plot;
    const solution = [Math.max(0, -b), Math.max(0, b)];
    axes("x", "w");
    path([[0, 1.9], [0, 0], [1.9, 0]], ink.gold, 3.5);
    path([[Math.max(-0.35, -0.35 - b), Math.max(-0.35 + b, -0.35)],
      [Math.min(1.9, 1.9 - b), Math.min(1.9 + b, 1.9)]], ink.coral);
    dot(solution, ink.text, 5);
    label(solution, "solution", ink.text, 8, b > 0 ? -7 : 20);
    return `(x⋆, w⋆) = ${pair(solution)}`;
  }

  function saddle(plot, [u, v]) {
    const { ink, axes, path, label, dot, arrow } = plot;
    axes("u", "v");
    for (const level of [-1, -0.5, -0.2, 0.2, 0.5, 1]) {
      const points = Array.from({ length: 40 }, (_, i) => {
        const first = Math.abs(level) / 1.35;
        const u = first + (1.9 - first) * i / 39;
        return [u, -level / u];
      });
      const color = level < 0 ? ink.blue : ink.gold;
      path(points, color, 1);
      path(points.map((point) => scale(point, -1)), color, 1);
    }
    const point = [u, v];
    arrow(point, [u + v, v], ink.coral);
    arrow(point, [u, v - u], ink.blue);
    dot(point, ink.text);
    dot([0, 0], ink.text, 3);
    const atSaddle = u === 0 && v === 0;
    if (!atSaddle) label(point, "(u, v)", ink.text);
    label([0, 0], "saddle", ink.text, -44, atSaddle ? 18 : -8);
    return atSaddle ? "Saddle at (0, 0) · Both directions are zero"
      : `ℒ(u, v) = ${(-u * v).toFixed(3)} · Descent in u = ${v.toFixed(2)} · Ascent in v = ${(-u).toFixed(2)}`;
  }

  function steps(plot, [step], method) {
    const { ink, circle, arrow, path, dot, label } = plot;
    const x = [-0.2, 0.1];
    const field = (p) => add(rotate(p), [-1.5, -1.5]);
    const forward = sub(x, scale(field(x), step));
    const y = projectDisk(forward);
    circle([0, 0], 1, ink.gold, ink.shade);
    arrow(x, forward, ink.coral);
    if (length(forward) > 1) {
      path([forward, y], ink.muted, 2, true);
      dot(forward, ink.coral);
      label(forward, "zₖ", ink.coral, -20, -10);
    }
    dot(x, ink.text);
    label(x, "xₖ", ink.text, -15, -13);
    dot(y, ink.text);
    label(y, method === "projected" ? "yₖ = xₖ₊₁" : "yₖ", ink.text, 7, -13);
    let next = y;
    if (method === "extra") {
      const corrected = sub(x, scale(field(y), step));
      next = projectDisk(corrected);
      arrow(x, corrected, ink.blue);
      if (length(corrected) > 1) {
        path([corrected, next], ink.blue, 2, true);
        dot(corrected, ink.blue, 3);
        label(corrected, "wₖ", ink.blue, 7, -10);
      }
    }
    if (method === "tseng") {
      next = add(y, scale(sub(field(x), field(y)), step));
      arrow(y, next, ink.blue);
    }
    if (method !== "projected") {
      dot(next, ink.gold, 5);
      label(next, "xₖ₊₁", ink.gold, -29, 21);
    }
    return `Prediction yₖ = ${pair(y)} · Next iterate = ${pair(next)} · ${length(next) <= 1 + 1e-12 ? "Feasible" : "Outside C"}`;
  }

  function drawPaths(plot, series) {
    const { ink, path, dot } = plot;
    const colors = [ink.coral, ink.gold, ink.blue];
    series.forEach((points, index) => {
      path(points, colors[index], 2.2, index === 1);
      dot(points[points.length - 1], colors[index]);
    });
  }

  function phasePortrait(canvas, paths) {
    const span = Math.max(1.25, ...paths.flat().map(length)) * 1.14;
    const plot = makePlot(canvas, [-span, span, -span, span]);
    if (!plot) return;
    const { ink, axes, circle, dot, label } = plot;
    axes();
    if (span < 6) circle([0, 0], 1, ink.border);
    drawPaths(plot, paths);
    dot([0, 0], ink.text, 3);
    label([0, 0], "x⋆", ink.text, 7, 17);
    if (span < 6) {
      dot([1, 0], ink.text, 3);
      label([1, 0], "start", ink.muted, 7, -8);
    }
  }

  function distancePlot(canvas, paths, count) {
    const distances = paths.map((points) => points.map((point, k) =>
      [k, Math.log10(Math.max(length(point), 1e-12))]
    ));
    const exponents = distances.flat().map(([, exponent]) => exponent);
    const low = Math.min(-1, Math.floor(Math.min(...exponents)));
    const high = Math.max(1, Math.ceil(Math.max(...exponents)));
    const right = Math.max(1, count);
    const plot = makePlot(canvas, [-right * 0.2, right, low - 0.4, high + 0.45], { equalUnits: false });
    if (!plot) return;
    const { ink, path, label } = plot;

    const tickStep = Math.max(1, Math.ceil((high - low) / 4));
    const ticks = new Set([low, 0, high]);
    for (let tick = tickStep; tick < high; tick += tickStep) ticks.add(tick);
    for (let tick = -tickStep; tick > low; tick -= tickStep) ticks.add(tick);
    for (const tick of ticks) {
      path([[0, tick], [right, tick]], ink.border, 1);
      const value = tick === -12 ? "≤1e−12" : tick === 0 ? "1" : `1e${tick < 0 ? "−" : "+"}${Math.abs(tick)}`;
      label([0, tick], value, ink.muted, -51, 4);
    }
    path([[0, low], [0, high]], ink.border, 1);
    const iterationStep = Math.max(1, Math.ceil(right / 4));
    for (let k = 0; k < count; k += iterationStep) {
      label([k, low], String(k), ink.muted, -4, 19);
    }
    label([count, low], String(count), ink.muted, -4, 19);
    label([0, high], "Distance ‖xₖ − x⋆‖", ink.muted, 0, -12);
    label([right, low], "Iteration k", ink.muted, -64, 35);
    drawPaths(plot, distances);
  }

  function trajectories(canvas, [step, count], choice, view) {
    const rotation = choice === "rotation";
    const field = rotation ? rotate : (x) => x;
    const forward = (x) => sub(x, scale(field(x), step));
    const extra = (x) => sub(x, scale(field(forward(x)), step));
    const proximal = rotation
      ? (x) => scale(forward(x), 1 / (1 + step * step))
      : (x) => scale(x, 1 / (1 + step));
    const paths = [forward, extra, proximal].map((update) => {
      const points = [[1, 0]];
      for (let k = 0; k < count; k++) points.push(update(points[k]));
      return points;
    });
    if (view === "path") phasePortrait(canvas, paths);
    else distancePlot(canvas, paths, count);
    const last = paths.map((points) => points[points.length - 1]);
    return `Distance after ${count} steps · ${last.map((x, i) =>
      `${["Projection", "Extragradient / Tseng", "Proximal"][i]} ${length(x).toPrecision(3)}`
    ).join(" · ")}`;
  }

  const diagrams = {
    geometry: [plane, geometry],
    projection: [plane, projection],
    operator: [plane, operator],
    optimization: [plane, optimization],
    "fixed-point": [[-0.12, 1.12, -0.83, 1.35], fixedPoint, { equalUnits: false }],
    nash: [square, nash],
    saddle: [[-2, 2, -1.8, 1.4], saddle],
    complementarity: [[-0.35, 1.9, -0.35, 1.9], complementarity],
    steps: [[-1.3, 2.55, -1.25, 2], steps],
  };

  for (const figure of document.querySelectorAll("[data-vi]")) {
    const canvas = figure.querySelector("canvas");
    const inputs = [...figure.querySelectorAll('input[type="range"]')];
    const select = figure.querySelector("select:not([data-view])");
    const view = figure.querySelector("[data-view]");
    const status = figure.querySelector("[data-status]");
    const type = figure.dataset.vi;

    const draw = () => {
      const values = inputs.map((input) => {
        const output = input.parentElement.querySelector(".vi-value");
        const precision = input.step && input.step !== "1" ? 2 : 0;
        output.textContent = Number(input.value).toFixed(precision) + (type === "geometry" ? "°" : "");
        return input.valueAsNumber;
      });
      if (type === "trajectories") {
        canvas.setAttribute("aria-label", view.value === "path"
          ? "Phase portraits of the projection, extragradient and proximal point iterations"
          : "Logarithmic distance curves for projection, extragradient and proximal point");
        status.textContent = trajectories(canvas, values, select.value, view.value);
      } else {
        const [bounds, render, options] = diagrams[type];
        const plot = makePlot(canvas, bounds, options);
        if (plot) status.textContent = render(plot, values, select?.value);
      }
    };

    figure.addEventListener("input", draw);
    window.addEventListener("themechange", draw);
    new ResizeObserver(draw).observe(canvas);
    draw();
  }
})();
