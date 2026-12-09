/* Figures for the two-region, synthetic vaccine-allocation example. */
(() => {
  "use strict";

  const { makePlot } = window.NotePlots;
  const stock = 0.2;
  const rate = 0.3;
  const recovery = 0.1;
  const mixing = 0.25;
  const within = rate * (1 - mixing);
  const between = rate * mixing;
  const timeStep = 60 / 600;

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

  function marginalBenefits(share) {
    const dose1 = stock * share / 100;
    const dose2 = stock - dose1;
    const state = Float64Array.of(
      0.7 - dose1, 0.7 - dose2, 0.02, 0.005,
      -1, 0, 0, 0,
      0, -1, 0, 0
    );
    const trial = new Float64Array(state.length);
    const k1 = new Float64Array(state.length);
    const k2 = new Float64Array(state.length);
    const k3 = new Float64Array(state.length);
    const k4 = new Float64Array(state.length);

    for (let step = 0; step < 600; step++) {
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
    }
    return [1 + state[4], 1 + state[9]];
  }

  function drawFeasibleSet(canvas, [used, share]) {
    const plot = makePlot(canvas, [-0.035, 0.25, -0.035, 0.235]);
    if (!plot) return "";
    const { ink, axes, dot, label, path } = plot;
    const first = stock * (used / 100) * (share / 100);
    const second = stock * (used / 100) - first;
    const onEdge = used === 100;

    axes("v₁", "v₂");
    path([[stock, 0], [0, 0], [0, stock]], ink.muted, 1.4);
    path([[0, stock], [stock, 0]], ink.gold, 2.4);
    path([[0, second], [stock - second, second]], ink.coral, 1.4, true);
    path([[first, 0], [first, stock - first]], ink.blue, 1.4, true);
    dot([first, second], ink.text, 5);
    label([0, stock], "0.20", ink.muted, -39, 6);
    label([stock, 0], "0.20", ink.muted, -11, 17);
    label([0.135, 0.065], "v₁ + v₂ = V", ink.gold, 7, -12);
    label([first, second], "v", ink.text, 8, onEdge ? 19 : -7);

    return `v₁ = ${first.toFixed(4)} · v₂ = ${second.toFixed(4)} · Stock left = ${(stock * (1 - used / 100)).toFixed(4)}`;
  }

  const samples = Array.from({ length: 41 }, (_, index) => marginalBenefits(2.5 * index));
  const curves = [0, 1].map((region) =>
    samples.map((benefits, index) => [2.5 * index, benefits[region]])
  );
  const crossing = 53.527;
  const crossingBenefit = marginalBenefits(crossing)[0];
  let previousShare;
  let selectedBenefits;

  function drawMarginals(canvas, [share]) {
    if (share !== previousShare) {
      previousShare = share;
      selectedBenefits = marginalBenefits(share);
    }
    const [first, second] = selectedBenefits;
    const plot = makePlot(canvas, [-17, 102, 1.055, 1.435], { equalUnits: false });
    if (!plot) return "";
    const { ink, dot, label, path } = plot;
    for (const benefit of [1.1, 1.2, 1.3, 1.4]) {
      path([[0, benefit], [100, benefit]], ink.border, 1);
      label([0, benefit], benefit.toFixed(2), ink.muted, -37, 4);
    }
    path([[0, 1.1], [0, 1.4]], ink.border, 1);
    path([[share, 1.1], [share, 1.4]], ink.muted, 1, true);
    path(curves[0], ink.coral, 2);
    path(curves[1], ink.gold, 2, true);
    dot([crossing, crossingBenefit], ink.text, 3);
    label([crossing, crossingBenefit], "Equal benefit", ink.text, 10, -14);
    dot([share, first], ink.coral);
    dot([share, second], ink.gold);
    for (const tick of [0, 25, 50, 75, 100]) label([tick, 1.1], `${tick}%`, ink.muted, -10, 16);
    label([50, 1.1], "Region 1 share of stock", ink.muted, -75, 34);
    label([0, 1.4], "Own-region marginal benefit", ink.muted, 0, -11);

    const direction = Math.abs(first - second) < 0.0001 ? "Benefits nearly equal"
      : first > second ? "Region 1 has the higher marginal benefit" : "Region 2 has the higher marginal benefit";
    return `−F₁ = ${first.toFixed(4)} · −F₂ = ${second.toFixed(4)} · ${direction}`;
  }

  for (const [id, render] of [
    ["vaccine-feasible", drawFeasibleSet],
    ["vaccine-marginals", drawMarginals],
  ]) {
    const figure = document.getElementById(id);
    const canvas = figure.querySelector("canvas");
    const sliders = [...figure.querySelectorAll("input")];
    const status = figure.querySelector("[data-status]");
    const draw = () => {
      const values = sliders.map((slider) => {
        const display = slider.closest("label").querySelector(".vi-value");
        display.textContent = `${slider.valueAsNumber}%`;
        return slider.valueAsNumber;
      });
      status.textContent = render(canvas, values);
    };
    figure.addEventListener("input", draw);
    window.addEventListener("themechange", draw);
    new ResizeObserver(draw).observe(canvas);
    draw();
  }
})();
