/* Figures for the energy-community MPC notes. Uses window.MPCFig from mpc-foundations.js. */
(() => {
  "use strict";

  const F = window.MPCFig;
  if (!F) return;
  const { setup, scale, animator, redrawOn, controls, playButton, fmt, reduceMotion } = F;

  function bind(figure, draw, actions = {}) {
    const canvas = figure.querySelector("canvas");
    const status = figure.querySelector(".fig-status");
    const render = () => {
      const S = setup(canvas);
      if (!S) return;
      const summary = draw(S);
      if (status && summary !== undefined && status.textContent !== summary) status.textContent = summary;
    };
    redrawOn(canvas, render);
    figure.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (b && actions[b.dataset.act]) actions[b.dataset.act]();
    });
    return render;
  }

  // Rounded box with a centred one- or two-line label.
  function node(P, x, y, w, h, lines, fill, ink) {
    const r = 9, ctx = P.ctx, x0 = x - w / 2, y0 = y - h / 2;
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0); ctx.arcTo(x0 + w, y0, x0 + w, y0 + h, r); ctx.arcTo(x0 + w, y0 + h, x0, y0 + h, r);
    ctx.arcTo(x0, y0 + h, x0, y0, r); ctx.arcTo(x0, y0, x0 + w, y0, r); ctx.closePath();
    ctx.fillStyle = P.C.bg; ctx.fill();
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.4; ctx.stroke();
    lines.forEach((t, i) => P.text(t, x, y + (i - (lines.length - 1) / 2) * 16, { color: ink, size: 13, weight: 700, align: "center", halo: false }));
  }

  // Point where the segment from the centre of a box of size (w, h) towards (tx, ty) leaves the box.
  function exit(cx, cy, w, h, tx, ty, margin = 5) {
    const dx = tx - cx, dy = ty - cy;
    const t = Math.min((w / 2 + margin) / Math.abs(dx || 1e-9), (h / 2 + margin) / Math.abs(dy || 1e-9));
    return [cx + dx * t, cy + dy * t];
  }

  /* ---------------- Who trades with whom (energy-community note) ---------------- */
  function initFlows(figure) {
    const DEMAND = 4;
    const ctl = controls(figure, () => render());
    const render = bind(figure, ({ w, h, C, narrow, pen: P }) => {
      const q = ctl.get("q"), r = DEMAND - q;
      const nw = narrow ? 92 : 118, nh = 50;
      const pos = narrow
        ? { ret: [w * 0.25, h * 0.15], pro: [w * 0.75, h * 0.15], cev: [w * 0.25, h * 0.86], tev: [w * 0.75, h * 0.86] }
        : { ret: [w * 0.14, h * 0.2], pro: [w * 0.62, h * 0.2], cev: [w * 0.38, h * 0.8], tev: [w * 0.87, h * 0.8] };
      const edge = (a, b, color, width, label, { both = false, side = 1, at = 0.5, dash = null } = {}) => {
        const [ax, ay] = pos[a], [bx, by] = pos[b];
        const p0 = exit(ax, ay, nw, nh, bx, by, both ? 8 : 5), p1 = exit(bx, by, nw, nh, ax, ay, 8);
        if (width > 0.2) {
          if (both) P.arrow(p1[0], p1[1], p0[0], p0[1], color, width, 9);
          P.arrow(p0[0], p0[1], p1[0], p1[1], color, width, 9 + width);
        }
        if (dash) P.line([p0, p1], color, 1.2, dash);
        const mx = p0[0] + (p1[0] - p0[0]) * at, my = p0[1] + (p1[1] - p0[1]) * at;
        const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
        const nx = -(p1[1] - p0[1]) / L, ny = (p1[0] - p0[0]) / L;
        const off = 12 + width / 2;
        const lx = mx + side * nx * off, ly = my + side * ny * off;
        const align = Math.abs(nx) < 0.3 ? "center" : (side * nx > 0 ? "left" : "right");
        label.forEach((t, i) => P.text(t, lx, ly + (i - (label.length - 1) / 2) * 15 + (Math.abs(nx) < 0.3 ? side * ny * 4 : 0), { color, size: 12, align }));
      };
      const kWhWidth = (e) => (e <= 1e-9 ? 0 : 1.5 + 2.2 * e);

      if (narrow) {
        edge("ret", "pro", C.muted, 1.4, ["import /", "export"], { both: true, side: -1 });
        edge("pro", "tev", C.muted, 1.4, ["charge /", "discharge"], { both: true, side: 1, at: 0.62 });
        edge("ret", "cev", C.third, kWhWidth(r), ["r =", `${fmt(r, 1)} kWh`], { side: 1, dash: r > 1e-9 ? null : [3, 4] });
        edge("pro", "cev", C.accent, kWhWidth(q), ["q = p =", `${fmt(q, 1)} kWh`], { side: 1, at: 0.55, dash: q > 1e-9 ? null : [3, 4] });
      } else {
        edge("ret", "pro", C.muted, 1.4, ["import â, export ǎ"], { both: true, side: -1 });
        edge("pro", "tev", C.muted, 1.4, ["charge / discharge", "storage w = u"], { both: true, side: -1 });
        edge("ret", "cev", C.third, kWhWidth(r), [`r = ${fmt(r, 1)} kWh`], { side: 1, dash: r > 1e-9 ? null : [3, 4] });
        edge("pro", "cev", C.accent, kWhWidth(q), [`q = p = ${fmt(q, 1)} kWh`], { side: -1, dash: q > 1e-9 ? null : [3, 4] });
      }

      node(P, ...pos.ret, nw, nh, ["Retailer"], C.thirdSoft, C.third);
      node(P, ...pos.pro, nw, nh, ["Prosumer"], C.accentSoft, C.accent);
      node(P, ...pos.cev, nw, nh, ["Charging EV", "needs 4 kWh"], C.mainSoft, C.main);
      node(P, ...pos.tev, nw, nh, ["Trading EV"], C.surface, C.text2);
      return `Retailer ${fmt(r, 1)} kWh + prosumer ${fmt(q, 1)} kWh = ${DEMAND} kWh. The prosumer records the same ${fmt(q, 1)} kWh as a sale.`;
    });
    render();
  }

  /* ---------------- The moving horizon (energy-community note) ---------------- */
  function initTimeline(figure) {
    const SLOTS = 12;
    // Illustrative forecast of rooftop generation per hourly slot (kWh), zero at night.
    const gen = Array.from({ length: SLOTS }, (_, h) => Math.max(0, Math.sin(Math.PI * (h - 2) / 8)) * 1.6);
    let pos = 0;   // animated window position (slot index, fractional while moving)
    const ctl = controls(figure, (name) => {
      if (name === "H") {
        const t = ctl.input("t");
        t.max = SLOTS - ctl.get("H");
        if (t.valueAsNumber > Number(t.max)) { ctl.set("t", Number(t.max)); return; }
      }
      if (name === "t" || name === "H") pos = ctl.get("t");
      render();
    });
    const render = bind(figure, ({ w, h, C, narrow, pen: P }) => {
      const H = ctl.get("H"), t = ctl.get("t");
      const pad = { l: narrow ? 30 : 40, r: 10, t: 34, b: 44 };
      const S = scale({ x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b }, [0, SLOTS], [-1.15, 2.1]);
      const cellTop = S.Y(-0.15), cellBot = S.Y(-1.05);
      P.axes({ ...S, bottom: S.Y(0) }, { xt: [], yt: [0, 1], ylab: "generation forecast (kWh)", grid: true, xTickLabels: false });
      // Forecast generation bars.
      for (let s = 0; s < SLOTS; s++) {
        if (gen[s] < 0.01) continue;
        P.rect(S.X(s + 0.14), S.Y(gen[s]), 0.72 * S.sx, S.Y(0) - S.Y(gen[s]), C.accentSoft, C.accent, 1);
      }
      // Slot cells.
      for (let s = 0; s < SLOTS; s++) {
        const x0 = S.X(s) + 2, cw = S.sx - 4;
        let fill = null, stroke = C.border, label = "";
        if (s < Math.floor(pos)) { fill = C.mainSoft; stroke = C.main; label = narrow ? "" : "done"; }
        P.rect(x0, cellTop, cw, cellBot - cellTop, fill, stroke, 1.2);
        if (label) P.text(label, x0 + cw / 2, (cellTop + cellBot) / 2, { color: C.main, size: 11, weight: 600, align: "center", halo: false });
        P.text(String(s), x0 + cw / 2, cellBot + 14, { color: C.muted, size: 12, weight: 500, align: "center", mono: true, halo: false });
      }
      // The window: first slot applied, the rest planned.
      const wx0 = S.X(pos) + 2, wx1 = S.X(Math.min(SLOTS, pos + H)) - 2;
      P.rect(S.X(pos) + 2, cellTop, S.sx - 4, cellBot - cellTop, C.main, null);
      for (let j = 1; j < H && pos + j < SLOTS; j++) P.rect(S.X(pos + j) + 2, cellTop, S.sx - 4, cellBot - cellTop, C.accentSoft, C.accent, 2);
      if (S.sx > 34) P.text("apply", S.X(pos + 0.5), (cellTop + cellBot) / 2, { color: C.bg, size: narrow ? 10 : 12, weight: 700, align: "center", halo: false });
      if (S.sx > 34) for (let j = 1; j < H && pos + j < SLOTS; j++) P.text("plan", S.X(pos + j + 0.5), (cellTop + cellBot) / 2, { color: C.accent, size: 12, align: "center", halo: false });
      // Bracket above the window.
      const by = S.Y(1.8);
      P.line([[wx0, by + 7], [wx0, by], [wx1, by], [wx1, by + 7]], C.accent, 1.8);
      P.text(`horizon H_{t} = {${t}, …, ${t + H - 1}}`, Math.min(Math.max(wx0, pad.l), w - pad.r - 170), by - 12, { color: C.accent, size: 12 });
      // Measurement at the start of the window.
      P.line([[S.X(pos), by + 10], [S.X(pos), cellTop - 4]], C.main, 1.4, [3, 3]);
      P.text("measure", S.X(pos) + 5, S.Y(1.45), { color: C.main, size: 12 });
      P.text("slot h", S.right, cellBot + 32, { color: C.muted, size: 13, align: "right" });
      const rest = H === 2 ? `slot ${t + 1} is a plan` : `slots ${t + 1}–${t + H - 1} are a plan`;
      return `t = ${t}: slot ${t} is applied, ${rest} that is recomputed at t = ${t + 1} from new measurements.`;
    }, {
      play: () => (player.running ? player.pause() : start()),
      reset: () => { player.pause(); ctl.set("t", 0); },
      step: () => { player.pause(); ctl.set("t", Math.min(tMax(), ctl.get("t") + 1)); },
    });
    const tMax = () => Number(ctl.input("t").max);
    let hold = 0;
    const player = animator(figure.querySelector("canvas"), (dt) => {
      const t = ctl.get("t");
      if (pos < t) { pos = Math.min(t, pos + dt * 2.5); render(); return true; }
      hold += dt;
      if (hold < 0.8) return true;
      hold = 0;
      if (t >= tMax()) return false;
      const input = ctl.input("t");
      input.value = t + 1;
      input.parentElement.querySelector("output").textContent = String(t + 1);
      return true;   // pos slides towards the new t on the next frames
    }, playButton(figure.querySelector('[data-act="play"]')));
    const start = () => { if (ctl.get("t") >= tMax()) ctl.set("t", 0); hold = 0; player.play(); };
    pos = ctl.get("t");
    render();
    if (!reduceMotion) start();
  }

  /* ---------------- Ledger (energy-vi note, plain HTML) ---------------- */
  const ledger = document.querySelector("[data-ledger]");
  if (ledger) {
    const slider = ledger.querySelector("input");
    const quantity = ledger.querySelector("[data-traded-energy]");
    const paid = ledger.querySelector("[data-paid]");
    const received = ledger.querySelector("[data-received]");
    const showPayment = () => {
      const energy = slider.valueAsNumber;
      const amount = `€${(energy * 0.20).toFixed(2)}`;
      quantity.textContent = `${energy} kWh`;
      paid.textContent = energy === 0 ? amount : `+${amount}`;
      received.textContent = energy === 0 ? amount : `−${amount}`;
    };
    slider.addEventListener("input", showPayment);
    showPayment();
  }

  /* ---------------- Projected gradient on a triangle (energy-vi note) ---------------- */
  function initProjected(figure) {
    const TARGET = [3.5, 2], START = [0.3, 0.4], SOL = [2.75, 1.25], STEP = 0.4, MAXN = 6;
    // Projection onto {s, b >= 0, s + b <= 4}. All trial points here have
    // nonnegative coordinates, so only the edge s + b = 4 can be violated; the
    // general case clips the shifted point and is kept for completeness.
    const project = ([s, b]) => {
      if (s >= 0 && b >= 0 && s + b <= 4) return [s, b];
      if (s >= 0 && b >= 0) {
        const e = (s + b - 4) / 2;
        const p = [s - e, b - e];
        if (p[0] >= 0 && p[1] >= 0) return p;
        return p[0] < 0 ? [0, 4] : [4, 0];
      }
      return [Math.min(4, Math.max(0, s)), Math.min(4, Math.max(0, b))];
    };
    const iterates = [START], trials = [null];
    for (let k = 0; k < MAXN; k++) {
      const x = iterates.at(-1);
      const y = x.map((v, i) => v - STEP * (v - TARGET[i]));
      trials.push(y); iterates.push(project(y));
    }
    let shown = 0;   // animated number of steps (fractional while drawing the next step)
    const ctl = controls(figure, () => { shown = ctl.get("n"); render(); });
    const render = bind(figure, ({ w, h, C, narrow, pen: P }) => {
      const n = ctl.get("n");
      const pad = { l: narrow ? 34 : 44, r: 12, t: 28, b: 42 };
      const S = scale({ x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b }, [-0.2, 4.4], [-0.2, 4.0], true);
      const X = ([a, b]) => [S.X(a), S.Y(b)];
      P.axes(S, { xt: [0, 1, 2, 3, 4], yt: [0, 1, 2, 3], xlab: "sell s (kWh)", ylab: "store b (kWh)", xAt: 0, yAt: 0 });
      P.fillPoly([X([0, 0]), X([4, 0]), X([0, 4])], C.accentSoft);
      P.line([X([4, 0]), X([0, 4])], C.accent, 2.2);
      P.line([X([0, 0]), X([4, 0])], C.accent, 1.2);
      P.line([X([0, 0]), X([0, 4])], C.accent, 1.2);
      P.text("s + b = 4", S.X(3.45) + 9, S.Y(0.55), { color: C.accent, size: 13 });
      P.text("feasible plans", S.X(0.2), S.Y(2.6), { color: C.accent, size: 13 });
      P.clip(S, () => {
        for (const r of [0.5, 1, 1.5, 2, 2.5, 3, 3.5]) {
          P.ctx.beginPath(); P.ctx.arc(S.X(TARGET[0]), S.Y(TARGET[1]), r * S.sx, 0, 2 * Math.PI);
          P.ctx.strokeStyle = C.border; P.ctx.lineWidth = 1.1; P.ctx.stroke();
        }
      });
      P.dot(...X(TARGET), 4.5, C.bg, C.muted, 2);
      P.text("target (3.5, 2)", S.X(TARGET[0]), S.Y(TARGET[1]) - 14, { color: C.muted, size: 12, align: "center" });

      const full = Math.floor(shown), frac = shown - full;
      for (let k = 1; k <= Math.min(MAXN, full + (frac > 0 ? 1 : 0)); k++) {
        const a = X(iterates[k - 1]), tr = X(trials[k]), pr = X(iterates[k]);
        const part = k <= full ? 1 : frac;
        const g = Math.min(1, part * 2), p = Math.max(0, part * 2 - 1);
        P.arrow(a[0], a[1], a[0] + (tr[0] - a[0]) * g, a[1] + (tr[1] - a[1]) * g, C.muted, 1.4, 7);
        if (p > 0 && Math.hypot(tr[0] - pr[0], tr[1] - pr[1]) > 0.5) {
          P.dot(tr[0], tr[1], 3.2, C.bg, C.muted, 1.4);
          P.line([tr, [tr[0] + (pr[0] - tr[0]) * p, tr[1] + (pr[1] - tr[1]) * p]], C.main, 1.6, [3, 3]);
        }
        if (k <= full) P.dot(pr[0], pr[1], 4, C.accent);
      }
      P.dot(...X(START), 4, C.accent);
      P.text("start", S.X(START[0]) + 8, S.Y(START[1]) + 13, { color: C.accent, size: 12 });
      P.dot(...X(SOL), 8, null, C.main, 2.4);
      P.text(narrow ? "solution" : "QP solution (2.75, 1.25)", S.X(SOL[0]) + 13, S.Y(SOL[1]) + 6, { color: C.main, size: 13 });
      const x = iterates[n], projected = trials[n] && (trials[n][0] + trials[n][1] > 4 + 1e-12);
      return `step ${n}: (s, b) = (${fmt(x[0])}, ${fmt(x[1])})` + (n ? (projected ? ` · trial point (${fmt(trials[n][0])}, ${fmt(trials[n][1])}) left the triangle and was projected` : " · trial point was feasible, no projection") : "") + ` · distance to the solution: ${fmt(Math.hypot(x[0] - SOL[0], x[1] - SOL[1]), 3)}`;
    }, {
      play: () => (player.running ? player.pause() : start()),
      reset: () => { player.pause(); ctl.set("n", 0); },
    });
    const player = animator(figure.querySelector("canvas"), (dt) => {
      const target = Math.min(MAXN, Math.floor(shown) + 1);
      shown = Math.min(target, shown + dt * 0.9);
      if (shown >= target - 1e-9) {
        shown = target;
        const input = ctl.input("n");
        input.value = target;
        input.parentElement.querySelector("output").textContent = String(target);
      }
      render();
      return shown < MAXN;
    }, playButton(figure.querySelector('[data-act="play"]')));
    const start = () => { if (ctl.get("n") >= MAXN) ctl.set("n", 0); shown = ctl.get("n"); player.play(); };
    shown = ctl.get("n");
    render();
  }

  const init = { flows: initFlows, timeline: initTimeline, projected: initProjected };
  for (const figure of document.querySelectorAll("[data-mpc-energy]")) init[figure.dataset.mpcEnergy]?.(figure);
})();
