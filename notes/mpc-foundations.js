/* Demonstrations for the linear MPC and residual notes. */
(() => {
  "use strict";

  const { makePlot } = window.NotePlots;
  const minimumCurvature = (5 - Math.sqrt(5)) / 2;
  const clamp = (x, lower, upper) => Math.min(upper, Math.max(lower, x));
  const clip = (x, limit = 1) => clamp(x, -limit, limit);
  const format = (x, digits = 2) => Number(x.toFixed(digits)).toFixed(digits);
  const pair = (u, digits = 2) => `(${u.map((v) => format(v, digits)).join(", ")})`;
  const gradient = ([u, v], x) => [3 * u + v + 2 * x, u + 2 * v + x];

  function optimalPair(x) {
    // The first control saturates at |x| = 5/3 and the second at |x| = 3.
    const first = clip(-3 * x / 5);
    return [first, clip(-(x + first) / 2)];
  }

  function predict(initial, controls) {
    const states = [initial];
    for (const u of controls) states.push(states.at(-1) + u);
    return states;
  }

  function solveHorizon(state, horizon, limit) {
    const u = Array(horizon).fill(0);
    // Cyclic coordinate minimization of the strictly convex condensed QP.
    // Each one-dimensional minimizer is clipped to the input interval.
    for (let sweep = 0; sweep < 1000; sweep++) {
      let change = 0;
      for (let i = 0; i < horizon; i++) {
        let gradient_i = (horizon - i) * state + u[i];
        for (let j = 0; j < horizon; j++) {
          gradient_i += (horizon - Math.max(i, j)) * u[j];
        }
        const next = clip(u[i] - gradient_i / (horizon - i + 1), limit);
        change = Math.max(change, Math.abs(u[i] - next));
        u[i] = next;
      }
      if (change < 1e-11) return u;
    }
    throw new Error("The horizon QP did not reach its coordinate tolerance.");
  }

  function horizonDemo(canvas, [horizon, limit, disturbance, k]) {
    const measured = [2.4];
    const plans = [];
    for (let t = 0; t <= k; t++) {
      const u = solveHorizon(measured[t], horizon, limit);
      plans.push(u);
      if (t < k) measured.push(measured[t] + u[0] + (t === 3 ? disturbance : 0));
    }
    const plan = plans[k];
    const predicted = predict(measured[k], plan);
    const previous = k > 0 ? predict(measured[k - 1], plans[k - 1]) : [];
    const end = Math.max(10, k + horizon);
    const top = Math.max(2.4, ...measured, ...predicted, ...previous) + 0.32;
    const plot = makePlot(canvas, [-0.4, end + 0.35, -0.35, top], { equalUnits: false });
    if (!plot) return "";
    const { ink, path, dot, label } = plot;
    path([[0, 0], [end, 0]], ink.border, 1.25);
    path([[0, 0], [0, top]], ink.border, 1.25);
    for (let t = 0; t <= end; t += 2) {
      path([[t, 0.04], [t, -0.04]], ink.muted, 1);
      label([t, 0], String(t), ink.muted, -4, 19);
    }
    label([end, 0], "time", ink.muted, 5, -6);
    label([0, top], "state", ink.muted, -13, -7);
    if (previous.length) path(previous.map((x, j) => [k - 1 + j, x]), ink.muted, 2, true);
    path(predicted.map((x, j) => [k + j, x]), ink.gold, 2.5, true);
    path(measured.map((x, t) => [t, x]), ink.coral, 2.7);
    for (const [t, x] of measured.entries()) dot([t, x], ink.coral, 3);
    dot([k, measured[k]], ink.coral, 5);
    dot([k + 1, predicted[1]], ink.gold, 4);
    const forecast = previous.length ? ` · Previous forecast for xₖ: ${format(previous[1])}` : "";
    return `k = ${k} · Measured xₖ = ${format(measured[k])}${forecast} · First move u₀|ₖ = ${format(plan[0])} · Plan ${pair(plan)}`;
  }

  function contour(center, radius) {
    const points = [];
    for (let i = 0; i <= 120; i++) {
      const angle = i * Math.PI / 60;
      // Map a circle back through the upper Cholesky factor of [[3, 1], [1, 2]].
      const dv = radius * Math.sin(angle) / Math.sqrt(5 / 3);
      const du = (radius * Math.cos(angle) - dv / Math.sqrt(3)) / Math.sqrt(3);
      points.push([center[0] + du, center[1] + dv]);
    }
    return points;
  }

  function qpDemo(canvas, [state]) {
    const plot = makePlot(canvas, [-3.1, 3.1, -1.65, 1.65]);
    if (!plot) return "";
    const { ink, axes, path, rect, dot, label } = plot;
    const center = [-3 * state / 5, -state / 5];
    const optimum = optimalPair(state);
    const [du, dv] = optimum.map((v, i) => v - center[i]);
    const touch = Math.sqrt(3 * du * du + 2 * du * dv + 2 * dv * dv);

    rect(-1, 1, -1, 1, ink.shade);
    axes("u₀", "u₁");
    for (const radius of [0.55, 1.2, 1.85, 2.5]) path(contour(center, radius), ink.border, 1.4);
    path([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]], ink.gold, 1.7);
    if (touch > 1e-8) {
      path(contour(center, touch), ink.coral, 2);
      dot(center, ink.muted);
      label(center, "free minimum", ink.muted, center[0] < 0 ? -92 : 8, 18);
    }
    dot(optimum, ink.coral, 5);
    label(optimum, "u⋆", ink.coral, 7, -11);
    const active = optimum.filter((value) => Math.abs(value) >= 1 - 1e-10).length;
    return `u⋆ = ${pair(optimum)} · Free minimum = ${pair(center)} · ${["Interior", "Edge", "Corner"][active]}`;
  }

  function saturationDemo(canvas, [target]) {
    const plot = makePlot(canvas, [-2.15, 2.15, -0.21, 2.3], { equalUnits: false });
    if (!plot) return "";
    const { ink, path, label, dot } = plot;
    const optimum = clip(target);
    const objective = (u) => (u - target) ** 2 / 2;
    const plotCurve = (lo, hi) => Array.from({ length: 91 }, (_, i) => {
      const u = lo + (hi - lo) * i / 90;
      return [u, objective(u)];
    });
    path([[-2.15, 0], [2.15, 0]], ink.border, 1.4);
    path([[-1, 0], [1, 0]], ink.gold, 4);
    path(plotCurve(-2.15, 2.15).filter(([, y]) => y <= 2.3), ink.muted, 1.5, true);
    const feasibleCurve = plotCurve(-1, 1).filter(([, y]) => y <= 2.3);
    if (feasibleCurve.length > 1) path(feasibleCurve, ink.gold, 2.8);
    for (const bound of [-1, 1]) {
      dot([bound, 0], ink.gold, 3);
      label([bound, 0], String(bound), ink.muted, -6, 17);
    }
    dot([target, 0], ink.muted, 4);
    dot([optimum, objective(optimum)], ink.coral, 5);
    label([optimum, objective(optimum)], "u⋆", ink.coral, 5, -11);
    label([2.15, 0], "u", ink.muted, 5, 15);
    label([-2.15, 2.3], "f(u)", ink.muted, -5, 0);
    const region = target <= -1 ? "Lower bound" : target >= 1 ? "Upper bound" : "Interior";
    return `${region} · u⋆ = ${format(optimum)} · f′(u⋆) = ${format(optimum - target)} · λ⁻ = ${format(Math.max(0, -1 - target))} · λ⁺ = ${format(Math.max(0, target - 1))}`;
  }

  function stoppingDemo(canvas, [state, iterations, tolerance]) {
    const plot = makePlot(canvas, [-1.55, 1.55, -1.77, 1.25]);
    if (!plot) return "";
    const { ink, path, circle, rect, dot, label } = plot;
    let candidate = [0, 0];
    for (let i = 0; i < iterations; i++) {
      const g = gradient(candidate, state);
      candidate = candidate.map((u, j) => clip(u - 0.4 * g[j]));
    }
    const g = gradient(candidate, state);
    const gap = g.reduce((sum, value, i) => sum + value * (candidate[i] + Math.sign(value)), 0);
    const radius = Math.sqrt(2 * gap / minimumCurvature);
    const [lower, upper] = [-1, 1].map((sign) => clip(candidate[0] + sign * radius));
    const firstError = Math.max(candidate[0] - lower, upper - candidate[0]);
    const displayLower = Math.floor(lower * 10000) / 10000;
    const displayUpper = Math.ceil(upper * 10000) / 10000;
    const displayError = Math.ceil(firstError * 10000) / 10000;
    const optimum = optimalPair(state);
    rect(-1, 1, -1, 1, ink.shade);
    if (radius > 0) circle(candidate, radius, ink.blue);
    path([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]], ink.gold, 1.6);
    path([[candidate[0], candidate[1]], [candidate[0], -1.35]], ink.coral, 1.25, true);
    path([[-1, -1.35], [1, -1.35]], ink.muted, 1.3);
    path([[lower, -1.35], [upper, -1.35]], ink.blue, 5);
    dot([lower, -1.35], ink.blue, 3);
    dot([upper, -1.35], ink.blue, 3);
    for (const bound of [-1, 1]) label([bound, -1.35], String(bound), ink.muted, -7, 17);
    label([1.15, -1.35], "u₀", ink.muted, 8, 1);
    dot(optimum, ink.gold, 4);
    dot(candidate, ink.coral, 4);
    label(candidate, "iterate", ink.coral, 7, -11);
    label(optimum, "u⋆", ink.gold, -22, 15);
    return `Gap ≈ ${gap.toPrecision(3)} · u₀⋆ ∈ [${format(displayLower, 4)}, ${format(displayUpper, 4)}] · First-move error ≤ ${format(displayError, 4)} · ${displayError <= tolerance ? "Within tolerance" : "Tolerance not certified"}`;
  }

  function residualDemo(canvas, [point, step], operator) {
    const plot = makePlot(canvas, [-0.12, 1.14, -0.12, 1.18], { equalUnits: false });
    if (!plot) return "";
    const { ink, axes, path, label, dot } = plot;
    const value = operator === "cubic" ? (x) => x ** 3 : (x) => 0.25 * x;
    const map = (x) => step * value(x);
    axes("|x|", "magnitude");
    path([[0, 0], [1, 1]], ink.gold, 2);
    path(Array.from({ length: 101 }, (_, i) => [i / 100, map(i / 100)]), ink.coral, 2.8);
    path([[point, 0], [point, point]], ink.muted, 1.3, true);
    dot([point, point], ink.gold);
    dot([point, map(point)], ink.coral);
    label([1, 1], "distance", ink.gold, -55, -10);
    label([1, map(1)], "residual", ink.coral, -51, 18);
    return `Distance = ${format(point, 3)} · ‖rτ‖ = ${format(map(point), 6)} · ‖rτ‖/τ = ${format(value(point), 6)}`;
  }

  function conditioningDemo(canvas, [mu, angle]) {
    const plot = makePlot(canvas, [-1.27, 1.27, -1.25, 1.25]);
    if (!plot) return "";
    const { ink, axes, circle, path, arrow, dot, label } = plot;
    const bearing = angle * Math.PI / 180;
    const x = [Math.cos(bearing), Math.sin(bearing)];
    const r = [mu * x[0], x[1]];
    const image = Array.from({ length: 121 }, (_, i) => {
      const phase = i * Math.PI / 60;
      return [mu * Math.cos(phase), Math.sin(phase)];
    });
    axes();
    circle([0, 0], 1, ink.gold);
    path(image, ink.blue, 1.8, true);
    arrow([0, 0], x, ink.gold);
    arrow([0, 0], r, ink.blue);
    dot(x, ink.gold);
    dot(r, ink.blue, 3);
    if (Math.hypot(x[0] - r[0], x[1] - r[1]) < 0.12) {
      label(x, "x and r₁", ink.text, 8, -8);
    } else {
      label(x, "x", ink.gold, 7, -10);
      label(r, "r₁", ink.blue, -16, 20);
    }
    const residual = Math.hypot(...r);
    return `Distance = 1.00 · ‖r₁‖ = ${format(residual, 3)} · Distance bound ‖r₁‖/μ = ${format(residual / mu, 3)}`;
  }

  const demos = {
    horizon: horizonDemo,
    "box-qp": qpDemo,
    saturation: saturationDemo,
    stopping: stoppingDemo,
    "residual-scale": residualDemo,
    conditioning: conditioningDemo,
  };

  for (const figure of document.querySelectorAll("[data-math-demo]")) {
    const canvas = figure.querySelector("canvas");
    const sliders = Array.from(figure.querySelectorAll("input[type=range]"), (input) => ({
      input,
      readout: input.parentElement.querySelector(".vi-value"),
    }));
    const status = figure.querySelector("[data-status]");
    const select = figure.querySelector("select");
    const render = demos[figure.dataset.mathDemo];

    function draw() {
      const values = sliders.map(({ input, readout }) => {
        const value = input.valueAsNumber;
        readout.textContent = format(value, Number(input.dataset.digits ?? 2));
        return value;
      });
      const summary = render(canvas, values, select?.value);
      if (status.textContent !== summary) status.textContent = summary;
    }

    figure.addEventListener("input", draw);
    figure.addEventListener("click", (event) => {
      const button = event.target.closest("[data-step-delta]");
      if (!button) return;
      const time = sliders.at(-1).input;
      time.value = button.dataset.stepDelta === "reset"
        ? time.min
        : clamp(time.valueAsNumber + Number(button.dataset.stepDelta), Number(time.min), Number(time.max));
      draw();
    });
    new ResizeObserver(draw).observe(canvas);
    window.addEventListener("themechange", draw);
    draw();
  }
})();
