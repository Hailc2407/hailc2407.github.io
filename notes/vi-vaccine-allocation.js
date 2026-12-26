/* Figures for the two-region, synthetic vaccine-allocation example.
   Model: two SIR regions with mixing, integrated by classical RK4 with step T/600,
   together with the forward sensitivities with respect to the two doses. */
(() => {
  "use strict";

  const { makePlot } = window.NotePlots;
  const stock = 0.2;
  const rate = 0.3;
  const recovery = 0.1;
  const mixing = 0.25;
  const horizon = 60;
  const stepsPerRun = 600;
  const susceptible = 0.7;
  const infectious = [0.02, 0.005];
  const within = rate * (1 - mixing);
  const between = rate * mixing;
  const timeStep = horizon / stepsPerRun;
  const crossingShare = 53.527; // bisection on F1 − F2 along the full-stock edge (see the note)

  function derivative(state, change) {
    const [s1, s2, i1, i2] = state;
    const force1 = within * i1 + between * i2;
    const force2 = between * i1 + within * i2;
    change[0] = -s1 * force1;
    change[1] = -s2 * force2;
    change[2] = -change[0] - recovery * i1;
    change[3] = -change[1] - recovery * i2;

    // Each remaining block is the derivative of the state in one dose coordinate.
    for (const offset of [4, 8]) {
      const infected1 = state[offset + 2];
      const infected2 = state[offset + 3];
      const forceChange1 = within * infected1 + between * infected2;
      const forceChange2 = between * infected1 + within * infected2;
      change[offset] = -force1 * state[offset] - s1 * forceChange1;
      change[offset + 1] = -force2 * state[offset + 1] - s2 * forceChange2;
      change[offset + 2] = -change[offset] - recovery * infected1;
      change[offset + 3] = -change[offset + 1] - recovery * infected2;
    }
  }

  // Integrates state and sensitivities for doses (v1, v2). Returns the final state
  // and, if `record` is set, the infectious fractions at every step.
  function simulate(dose1, dose2, record = false) {
    const state = Float64Array.of(
      susceptible - dose1, susceptible - dose2, infectious[0], infectious[1],
      -1, 0, 0, 0,
      0, -1, 0, 0
    );
    const trial = new Float64Array(state.length);
    const k1 = new Float64Array(state.length);
    const k2 = new Float64Array(state.length);
    const k3 = new Float64Array(state.length);
    const k4 = new Float64Array(state.length);
    const trace = record ? [[0, state[2], state[3]]] : null;

    for (let step = 0; step < stepsPerRun; step++) {
      derivative(state, k1);
      for (let j = 0; j < state.length; j++) trial[j] = state[j] + timeStep * k1[j] / 2;
      derivative(trial, k2);
      for (let j = 0; j < state.length; j++) trial[j] = state[j] + timeStep * k2[j] / 2;
      derivative(trial, k3);
      for (let j = 0; j < state.length; j++) trial[j] = state[j] + timeStep * k3[j];
      derivative(trial, k4);
      for (let j = 0; j < state.length; j++) {
        state[j] += timeStep * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]) / 6;
      }
      if (record) trace.push([(step + 1) * timeStep, state[2], state[3]]);
    }
    const cases = [susceptible - dose1 - state[0], susceptible - dose2 - state[1]];
    // F_i = dA_i/dv_i = -1 - dS_i(T)/dv_i; the marginal benefit is -F_i.
    const benefits = [1 + state[4], 1 + state[9]];
    return { state, trace, cases, benefits };
  }

  const splitOf = (share) => [stock * share / 100, stock * (1 - share / 100)];
  const fixed = (x, digits) => x.toFixed(digits);

  /* ---------- Figure: feasible allocations ---------- */
  function drawFeasibleSet(plot, [used, share]) {
    const { ink, grid, fill, path, dot, ring, text, arrow } = plot;
    const total = stock * used / 100;
    const first = total * share / 100;
    const second = total - first;
    const star = splitOf(crossingShare);
    grid({
      xticks: [[0, "0"], [0.1, "0.1"], [0.2, "0.2"]],
      yticks: [[0, "0"], [0.1, "0.1"], [0.2, "0.2"]],
      xLabel: "v₁", yLabel: "v₂", frame: false,
    });
    fill([[0, 0], [stock, 0], [0, stock]], ink.accentSoft);
    path([[stock, 0], [0, 0], [0, stock]], ink.muted, 1.3);
    path([[0, stock], [stock, 0]], ink.accent, 3.5);
    text([0.12, 0.08], "full-stock edge v₁ + v₂ = V", { color: ink.accent, dx: 10, dy: -6 });
    text([0.045, 0.045], "C", { color: ink.accent, size: 15 });

    // Unilateral ranges: region 1 moves horizontally, region 2 vertically.
    path([[0, second], [stock - second, second]], ink.main, 2, [6, 5]);
    path([[first, 0], [first, stock - first]], ink.third, 2, [6, 5]);
    if (stock - second - first > 0.004) arrow([first, second], [stock - second, second], ink.main, 2.2);
    if (stock - first - second > 0.004) arrow([first, second], [first, stock - first], ink.third, 2.2);

    ring(star, ink.text, 7);
    text(star, "v⋆", { dx: -10, dy: -10, align: "right" });
    dot([first, second], ink.text, 5);
    text([first, second], "v", { dx: -10, dy: 14, align: "right" });
    const left = stock - total;
    return `v = (${fixed(first, 4)}, ${fixed(second, 4)}) · stock left ${fixed(left, 4)} · ` +
      (left > 1e-9 ? "either region can still raise its own allocation" : "neither region can raise its own allocation alone");
  }

  /* ---------- Figure: epidemic curves for one split ---------- */
  const baseline = simulate(0, 0, true);
  const peak = Math.max(...baseline.trace.map(([, a, b]) => Math.max(a, b)));
  let cachedShare;
  let cachedRun;

  function drawEpidemic(plot, [share]) {
    const { ink, grid, path, text } = plot;
    if (share !== cachedShare) {
      cachedShare = share;
      cachedRun = simulate(...splitOf(share), true);
    }
    const yTop = Math.ceil(peak * 20) / 20;
    const yticks = [];
    for (let y = 0; y <= yTop + 1e-9; y += 0.05) yticks.push([y, y.toFixed(2)]);
    grid({
      xticks: [0, 20, 40, 60].map((t) => [t, String(t)]),
      yticks,
      xLabel: "time t", yLabel: "infectious fraction Iᵢ(t)",
    });
    const colors = [ink.main, ink.accent];
    for (const region of [0, 1]) {
      path(baseline.trace.map((row) => [row[0], row[1 + region]]), colors[region], 1.4, [5, 5]);
      path(cachedRun.trace.map((row) => [row[0], row[1 + region]]), colors[region], 2.8);
    }
    const early = cachedRun.trace[60];
    text([early[0], early[1]], "region 1", { color: colors[0], dx: -4, dy: -14, align: "right" });
    text([early[0], early[2]], "region 2", { color: colors[1], dx: 6, dy: 14 });
    const top = baseline.trace.reduce((best, row) => (row[1] > best[1] ? row : best));
    text([top[0], top[1]], "dashed: no vaccine", { color: ink.muted, dy: -14, align: "center", size: 12 });
    const [a1, a2] = cachedRun.cases;
    const [b1, b2] = baseline.cases;
    return `A₁ = ${fixed(a1, 3)} · A₂ = ${fixed(a2, 3)} · total ${fixed(a1 + a2, 3)} (no vaccine: ${fixed(b1 + b2, 3)})`;
  }

  /* ---------- Figure: own-region marginal benefits along the edge ---------- */
  const samples = Array.from({ length: 81 }, (_, index) => simulate(...splitOf(1.25 * index)).benefits);
  const curves = [0, 1].map((region) => samples.map((benefits, index) => [1.25 * index, benefits[region]]));
  const crossingBenefit = simulate(...splitOf(crossingShare)).benefits[0];
  let previousShare;
  let selectedBenefits;

  function drawMarginals(plot, [share]) {
    const { ink, grid, path, dot, ring, text, arrow } = plot;
    if (share !== previousShare) {
      previousShare = share;
      selectedBenefits = simulate(...splitOf(share)).benefits;
    }
    const [first, second] = selectedBenefits;
    grid({
      xticks: [0, 25, 50, 75, 100].map((t) => [t, `${t}%`]),
      yticks: [1.1, 1.2, 1.3, 1.4].map((b) => [b, b.toFixed(1)]),
      xLabel: "region 1 share of the stock, v₁/V",
      yLabel: "own marginal benefit −Fᵢ",
    });
    path(curves[0], ink.main, 2.8);
    path(curves[1], ink.accent, 2.8);
    text([4, curves[0][3][1]], "region 1: −F₁", { color: ink.main, dy: -14 });
    text([4, curves[1][3][1]], "region 2: −F₂", { color: ink.accent, dy: 14 });

    path([[share, 1.06], [share, Math.max(first, second)]], ink.muted, 1.2, [4, 4]);
    dot([share, first], ink.main, 5);
    dot([share, second], ink.accent, 5);
    ring([crossingShare, crossingBenefit], ink.text, 7);
    text([crossingShare, crossingBenefit], "v⋆: 53.5%", { dy: 20, align: "center" });

    const gap = first - second;
    if (Math.abs(gap) > 0.004) {
      const toward = gap > 0 ? 1 : -1;
      const start = share;
      const end = Math.max(0, Math.min(100, share + toward * 14));
      arrow([start, 1.085], [end, 1.085], ink.text2, 2, 8);
      text([end, 1.085], `move doses to region ${gap > 0 ? 1 : 2}`, { color: ink.text2, dx: toward * 8, align: toward > 0 ? "left" : "right", size: 12 });
    }
    const verdict = Math.abs(gap) < 0.0005 ? "benefits equal: v satisfies the VI"
      : `region ${gap > 0 ? 1 : 2} has the larger marginal benefit`;
    return `−F₁ = ${fixed(first, 4)} · −F₂ = ${fixed(second, 4)} · ${verdict}`;
  }

  const figures = [
    ["vaccine-feasible", drawFeasibleSet, [0, stock, 0, stock], { padding: [48, 24, 24, 54] }],
    ["vaccine-epidemic", drawEpidemic, [0, horizon, 0, Math.ceil(peak * 20) / 20], { equalUnits: false, padding: [52, 18, 30, 54] }],
    ["vaccine-marginals", drawMarginals, [0, 100, 1.06, 1.42], { equalUnits: false, padding: [48, 18, 30, 54] }],
  ];

  for (const [id, render, bounds, options] of figures) {
    const figure = document.getElementById(id);
    if (!figure) continue;
    const canvas = figure.querySelector("canvas");
    const sliders = [...figure.querySelectorAll("input")];
    const status = figure.querySelector("[data-status]");
    const draw = () => {
      const values = sliders.map((slider) => {
        const display = slider.closest("label").querySelector(".vi-value");
        const digits = slider.step && slider.step.includes(".") ? slider.step.split(".")[1].length : 0;
        display.textContent = `${slider.valueAsNumber.toFixed(digits)}%`;
        return slider.valueAsNumber;
      });
      const plot = makePlot(canvas, bounds, options);
      if (!plot) return;
      const summary = render(plot, values);
      if (status.textContent !== summary) status.textContent = summary;
    };
    figure.addEventListener("input", draw);
    window.addEventListener("themechange", draw);
    new ResizeObserver(draw).observe(canvas);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    draw();
  }
})();
