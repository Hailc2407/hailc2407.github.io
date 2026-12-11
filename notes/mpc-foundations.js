/* Figures for the linear MPC notes (and two residual demos used by vi-residual-error-bounds).
   window.MPCFig holds the small canvas toolkit shared with mpc.js. */
(() => {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* Toolkit                                                             */
  /* ------------------------------------------------------------------ */
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const SANS = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif';
  const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';

  function palette() {
    const s = getComputedStyle(document.documentElement);
    const g = (n) => s.getPropertyValue(n).trim();
    const dark = document.documentElement.dataset.theme !== "light";
    return {
      dark, text: g("--text"), text2: g("--text-2"), muted: g("--muted"), faint: g("--faint"),
      border: g("--border"), borderSoft: g("--border-soft"), bg: g("--bg"), surface: g("--surface"),
      coral: g("--coral"), gold: g("--gold"), coralSoft: g("--coral-soft"), goldSoft: g("--gold-soft"),
      blue: dark ? "#75c4eb" : "#2b7299",
      blueSoft: dark ? "rgba(117, 196, 235, 0.16)" : "rgba(43, 114, 153, 0.12)",
    };
  }

  // Size the backing store to the CSS box and return a pen in CSS pixels.
  function setup(canvas) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return null;
    const dpr = window.devicePixelRatio || 1;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const C = palette();
    return { ctx, w, h, C, narrow: w < 520, pen: pen(ctx, C) };
  }

  // Map data coordinates into a pixel box. With equal=true both axes use the same unit.
  function scale(box, [x0, x1], [y0, y1], equal = false) {
    let sx = box.w / (x1 - x0), sy = box.h / (y1 - y0), ox = box.x, oy = box.y;
    if (equal) {
      const s = Math.min(sx, sy);
      ox += (box.w - s * (x1 - x0)) / 2; oy += (box.h - s * (y1 - y0)) / 2; sx = sy = s;
    }
    return {
      X: (v) => ox + (v - x0) * sx, Y: (v) => oy + (y1 - v) * sy, sx, sy, x0, x1, y0, y1,
      left: ox, right: ox + sx * (x1 - x0), top: oy, bottom: oy + sy * (y1 - y0),
    };
  }

  function niceTicks(a, b, count = 5) {
    const raw = (b - a) / count, mag = 10 ** Math.floor(Math.log10(raw)), e = raw / mag;
    const step = (e >= 7 ? 10 : e >= 3 ? 5 : e >= 1.5 ? 2 : 1) * mag;
    const out = [];
    for (let v = Math.ceil(a / step - 1e-9) * step; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)));
    return out;
  }

  const fmtTick = (v) => (Math.abs(v) < 1e-10 ? "0" : String(Number(v.toFixed(2))).replace("-", "−"));

  function pen(ctx, C) {
    const P = {
      ctx, C,
      line(points, color, width = 2, dash = null) {
        if (points.length < 2) return;
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = "round"; ctx.lineCap = "round";
        ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
      },
      fillPoly(points, color) {
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath(); ctx.fillStyle = color; ctx.fill();
      },
      rect(x, y, w, h, fill, stroke, width = 1.5) {
        if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.strokeRect(x, y, w, h); }
      },
      dot(x, y, r, fill, ring = null, ringWidth = 2) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (ring) { ctx.strokeStyle = ring; ctx.lineWidth = ringWidth; ctx.stroke(); }
      },
      // Text with optional TeX-like sub- and superscripts: "u_{0|k}", "λ^{+}".
      text(str, x, y, { color = C.text, size = 13, weight = 600, align = "left", base = "middle", mono = false, halo = true } = {}) {
        const family = mono ? MONO : SANS;
        const parts = [];
        const re = /([_^])\{([^}]*)\}/g;
        let last = 0, m;
        while ((m = re.exec(str))) {
          if (m.index > last) parts.push([str.slice(last, m.index), 0]);
          parts.push([m[2], m[1] === "_" ? 1 : -1]);
          last = re.lastIndex;
        }
        if (last < str.length) parts.push([str.slice(last), 0]);
        const small = Math.round(size * 0.74);
        const fontOf = (shift) => `${weight} ${shift ? small : size}px ${family}`;
        const widths = parts.map(([t, shift]) => { ctx.font = fontOf(shift); return ctx.measureText(t).width; });
        const total = widths.reduce((a, b) => a + b, 0);
        let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
        ctx.textAlign = "left"; ctx.textBaseline = base;
        parts.forEach(([t, shift], i) => {
          ctx.font = fontOf(shift);
          const cy = y + shift * size * (shift > 0 ? 0.3 : 0.38);
          if (halo) { ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.strokeStyle = C.bg; ctx.strokeText(t, cx, cy); }
          ctx.fillStyle = color; ctx.fillText(t, cx, cy);
          cx += widths[i];
        });
        return total;
      },
      arrow(x0, y0, x1, y1, color, width = 1.8, head = 8) {
        const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
        if (L < 1) return;
        head = Math.min(head, L * 0.6);
        P.line([[x0, y0], [x1 - dx / L * head * 0.7, y1 - dy / L * head * 0.7]], color, width);
        const a = Math.atan2(dy, dx);
        ctx.beginPath(); ctx.moveTo(x1, y1);
        ctx.lineTo(x1 - head * Math.cos(a - 0.42), y1 - head * Math.sin(a - 0.42));
        ctx.lineTo(x1 - head * Math.cos(a + 0.42), y1 - head * Math.sin(a + 0.42));
        ctx.closePath(); ctx.fillStyle = color; ctx.fill();
      },
      clip(S, fn) {
        ctx.save(); ctx.beginPath(); ctx.rect(S.left, S.top, S.right - S.left, S.bottom - S.top); ctx.clip();
        fn(); ctx.restore();
      },
      // Grid, axis lines and tick labels for a scale S.
      axes(S, { xt, yt, xlab, ylab, xAt, yAt, grid = true, xTickLabels = true, yTickLabels = true, size = 12 } = {}) {
        const xs = xt || niceTicks(S.x0, S.x1), ys = yt || niceTicks(S.y0, S.y1, 4);
        if (grid) {
          for (const v of xs) P.line([[S.X(v), S.top], [S.X(v), S.bottom]], C.borderSoft, 1);
          for (const v of ys) P.line([[S.left, S.Y(v)], [S.right, S.Y(v)]], C.borderSoft, 1);
        }
        const ax = yAt === undefined ? S.bottom : S.Y(yAt);
        const ay = xAt === undefined ? S.left : S.X(xAt);
        P.line([[S.left, ax], [S.right, ax]], C.border, 1.3);
        P.line([[ay, S.top], [ay, S.bottom]], C.border, 1.3);
        if (xTickLabels) for (const v of xs) P.text(fmtTick(v), S.X(v), S.bottom + 13, { color: C.muted, size, weight: 500, align: "center", mono: true, halo: false });
        if (yTickLabels) for (const v of ys) P.text(fmtTick(v), S.left - 7, S.Y(v), { color: C.muted, size, weight: 500, align: "right", mono: true, halo: false });
        if (xlab) P.text(xlab, S.right, S.bottom + (xTickLabels ? 30 : 14), { color: C.muted, size: 13, align: "right" });
        if (ylab) P.text(ylab, S.left - 2, S.top - 12, { color: C.muted, size: 13, align: "left" });
      },
    };
    return P;
  }

  // requestAnimationFrame loop that runs only while playing and on screen.
  function animator(el, tick, onState) {
    let running = false, visible = true, raf = 0, last = 0;
    function frame(ts) {
      raf = 0;
      if (!running) return;
      if (!visible) { last = 0; return; }
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
      last = ts;
      if (tick(dt) === false) { running = false; last = 0; onState(false); return; }
      raf = requestAnimationFrame(frame);
    }
    const kick = () => { if (running && visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } };
    if ("IntersectionObserver" in window) {
      visible = false;
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; kick(); }).observe(el);
    }
    return {
      play() { running = true; onState(true); kick(); },
      pause() { running = false; onState(false); },
      get running() { return running; },
    };
  }

  // Redraw on theme change, resize and font load.
  function redrawOn(canvas, draw) {
    window.addEventListener("themechange", () => draw());
    let lastW = 0;
    new ResizeObserver(() => { if (canvas.clientWidth !== lastW) { lastW = canvas.clientWidth; draw(); } }).observe(canvas);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => draw());
  }

  // Sliders inside a figure: <input name="..."> with an <output> sibling.
  function controls(figure, onInput) {
    const inputs = {};
    for (const input of figure.querySelectorAll("input[type=range][name]")) {
      const out = input.parentElement.querySelector("output");
      const digits = Number(input.dataset.digits ?? 2);
      const show = () => { if (out) out.textContent = Number(input.value).toFixed(digits).replace("-", "−"); };
      inputs[input.name] = input;
      input.addEventListener("input", () => { show(); onInput(input.name); });
      show();
    }
    return {
      get: (name) => inputs[name].valueAsNumber,
      set(name, value) {
        const input = inputs[name];
        input.value = value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      },
      input: (name) => inputs[name],
    };
  }

  function playButton(button) {
    const set = (on) => { button.textContent = on ? "Pause" : "Play"; button.classList.toggle("on", on); };
    return set;
  }

  const fmt = (x, d = 2) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace("-", "−");
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

  window.MPCFig = { palette, setup, scale, niceTicks, pen, animator, redrawOn, controls, playButton, fmt, clamp, reduceMotion };

  /* ------------------------------------------------------------------ */
  /* Shared model: x+ = x + u, cost 1/2 sum (x_{j+1}^2 + u_j^2)          */
  /* ------------------------------------------------------------------ */
  const clip = (x, limit = 1) => clamp(x, -limit, limit);
  const H2 = [[3, 1], [1, 2]];
  const minCurvature = (5 - Math.sqrt(5)) / 2;   // smallest eigenvalue of H2
  const grad2 = ([u, v], x) => [3 * u + v + 2 * x, u + 2 * v + x];

  // Exact solution of the two-move QP with |u_j| <= 1 (see the text of Part 2).
  function optimalPair(x) {
    const first = clip(-3 * x / 5);
    return [first, clip(-(x + first) / 2)];
  }

  function predict(x0, controls) {
    const states = [x0];
    for (const u of controls) states.push(states.at(-1) + u);
    return states;
  }

  // Cyclic coordinate minimization of the strictly convex condensed QP, each
  // one-dimensional minimizer clipped to [-limit, limit].
  function solveHorizon(state, N, limit) {
    const u = Array(N).fill(0);
    for (let sweep = 0; sweep < 2000; sweep++) {
      let change = 0;
      for (let i = 0; i < N; i++) {
        let g = (N - i) * state + u[i];
        for (let j = 0; j < N; j++) g += (N - Math.max(i, j)) * u[j];
        const next = clip(u[i] - g / (N - i + 1), limit);
        change = Math.max(change, Math.abs(u[i] - next));
        u[i] = next;
      }
      if (change < 1e-12) break;
    }
    return u;
  }

  function bindFigure(figure, draw, { onPlay, onReset, onStep } = {}) {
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
      if (!b) return;
      if (b.dataset.act === "play" && onPlay) onPlay(b);
      if (b.dataset.act === "reset" && onReset) onReset();
      if (b.dataset.act === "step" && onStep) onStep();
    });
    return render;
  }

  /* ------------------------------------------------------------------ */
  /* Part 1: the receding horizon                                       */
  /* ------------------------------------------------------------------ */
  function initHorizon(figure) {
    const KMAX = 10, X0 = 2.4, DIST_AT = 3;
    let sim = null, simKey = "";
    const ctl = controls(figure, (name) => { if (name !== "k") sim = null; render(); });
    const simulate = () => {
      const N = ctl.get("N"), b = ctl.get("b"), d = ctl.get("d");
      const key = `${N}|${b}|${d}`;
      if (sim && key === simKey) return sim;
      const xs = [X0], plans = [], preds = [];
      for (let t = 0; t <= KMAX; t++) {
        const u = solveHorizon(xs[t], N, b);
        plans.push(u); preds.push(predict(xs[t], u));
        if (t < KMAX) xs.push(xs[t] + u[0] + (t === DIST_AT ? d : 0));
      }
      let lo = 0, hi = X0;
      for (const p of preds) for (const v of p) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
      for (const v of xs) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
      simKey = key;
      sim = { N, b, d, xs, plans, preds, lo, hi };
      return sim;
    };

    const render = bindFigure(figure, ({ ctx, w, h, C, narrow, pen: P }) => {
      const s = simulate(), k = ctl.get("k"), { N, b, d, xs, plans, preds } = s;
      const pad = { l: narrow ? 38 : 46, r: narrow ? 8 : 14, t: 30, b: 40 }, gap = 40;
      const inner = h - pad.t - pad.b - gap, hTop = inner * 0.58;
      const xmax = Math.max(14, KMAX + N);
      const xr = [-0.4, xmax + 0.4];
      const boxW = w - pad.l - pad.r;
      const top = scale({ x: pad.l, y: pad.t, w: boxW, h: hTop }, xr, [Math.min(-0.4, s.lo - 0.2), s.hi + 0.35]);
      const bot = scale({ x: pad.l, y: pad.t + hTop + gap, w: boxW, h: inner - hTop }, xr, [-1.75, 1.75]);
      const xt = niceTicks(0, xmax, narrow ? 4 : 7).filter((v) => v >= 0);

      // Horizon window spanning both panels.
      const bx0 = top.X(k), bx1 = top.X(k + N);
      P.rect(bx0, top.top, bx1 - bx0, bot.bottom - top.top, C.goldSoft);
      P.line([[bx0, top.top], [bx0, bot.bottom]], C.gold, 1, [3, 4]);
      P.line([[bx1, top.top], [bx1, bot.bottom]], C.gold, 1, [3, 4]);

      P.axes(top, { xt, yt: niceTicks(top.y0, top.y1, 4), ylab: "state x", yAt: 0, xTickLabels: false });
      P.axes(bot, { xt, yt: [-1, 0, 1], ylab: "input u", yAt: 0, xlab: "sample", xTickLabels: true });
      P.text(`horizon N = ${N}`, Math.min(bx0 + 6, w - pad.r - 96), top.top + 11, { color: C.gold, size: 12 });

      P.clip(top, () => {
        // Forecast made one sample earlier.
        if (k >= 1) P.line(preds[k - 1].map((x, j) => [top.X(k - 1 + j), top.Y(x)]), C.muted, 1.4, [2, 4]);
        // Disturbance: what the model predicted for x_4 versus what was measured.
        if (k > DIST_AT && d > 0) {
          const xf = preds[DIST_AT][1], xm = xs[DIST_AT + 1];
          const X = top.X(DIST_AT + 1);
          P.dot(X, top.Y(xf), 4.5, C.bg, C.muted, 1.6);
          P.arrow(X, top.Y(xf) - 6, X, top.Y(xm) + 8, C.muted, 1.5, 7);
          P.text(`d_{3} = ${fmt(d)}`, X - 9, top.Y(xf) + 15, { color: C.muted, size: 12, align: "right" });
        }
        // Current prediction.
        const pr = preds[k].map((x, j) => [top.X(k + j), top.Y(x)]);
        P.line(pr, C.gold, 2.2, [6, 4]);
        pr.slice(1).forEach(([x, y]) => P.dot(x, y, 3.6, C.bg, C.gold, 1.8));
        // Closed loop.
        const cl = xs.slice(0, k + 1).map((x, t) => [top.X(t), top.Y(x)]);
        P.line(cl, C.coral, 2.6);
        cl.forEach(([x, y]) => P.dot(x, y, 3.4, C.coral));
        P.dot(top.X(k), top.Y(xs[k]), 6, C.coral, C.bg, 2);
      });
      const lastPred = preds[k].at(-1);
      if (k + N <= xmax) P.text("prediction", Math.min(top.X(k + N) + 6, w - pad.r - 70), top.Y(lastPred) - 13, { color: C.gold, size: 12 });
      P.text(`x_{k} = ${fmt(xs[k])}`, top.X(k) + 9, top.Y(xs[k]) - 14, { color: C.coral, size: 13 });
      if (k >= 2) P.text("closed loop", top.X(0) + 8, top.Y(xs[0]) + 2, { color: C.coral, size: 12 });

      // Inputs: bounds, applied moves, planned moves.
      for (const sgn of [1, -1]) {
        P.line([[bot.left, bot.Y(sgn * b)], [bot.right, bot.Y(sgn * b)]], C.muted, 1.2, [5, 4]);
        P.text(sgn > 0 ? "+b" : "−b", bot.right - 2, bot.Y(sgn * b) + (sgn > 0 ? -9 : 10), { color: C.muted, size: 12, align: "right" });
      }
      const stairs = (vals, t0) => {
        const pts = [];
        vals.forEach((u, j) => { pts.push([bot.X(t0 + j), bot.Y(u)], [bot.X(t0 + j + 1), bot.Y(u)]); });
        return pts;
      };
      const applied = plans.slice(0, k).map((u) => u[0]);
      if (applied.length) P.line(stairs(applied, 0), C.coral, 2.4);
      if (applied.length >= 2) P.text("applied", bot.X(0) + 4, bot.Y(applied[0]) + (applied[0] < 0 ? 14 : -13), { color: C.coral, size: 12 });
      P.line(stairs(plans[k], k), C.gold, 2, [6, 4]);
      P.line([[bot.X(k), bot.Y(plans[k][0])], [bot.X(k + 1), bot.Y(plans[k][0])]], C.gold, 4);
      const atBound = plans[k].filter((u) => Math.abs(u) >= b - 1e-9).length;
      if (Math.abs(plans[k][0]) >= b - 1e-9) {
        const y = bot.Y(plans[k][0]);
        P.text("first move at the bound", Math.min(bot.X(k) + 4, w - pad.r - 150), y + (plans[k][0] < 0 ? 15 : -14), { color: C.gold, size: 12 });
      } else {
        P.text("next move", Math.min(bot.X(k) + 4, w - pad.r - 64), bot.Y(plans[k][0]) + (plans[k][0] < 0 ? 15 : -14), { color: C.gold, size: 12 });
      }

      const forecast = k >= 1 ? `, predicted at k = ${k - 1}: ${fmt(preds[k - 1][1])}` : "";
      return `k = ${k} · measured xₖ = ${fmt(xs[k])}${forecast} · first move u₀|ₖ = ${fmt(plans[k][0])} · ${atBound} of ${N} planned moves at the bound`;
    }, {
      onPlay: () => (player.running ? player.pause() : start()),
      onReset: () => { player.pause(); ctl.set("k", 0); },
      onStep: () => { player.pause(); ctl.set("k", Math.min(KMAX, ctl.get("k") + 1)); },
    });

    const playBtn = figure.querySelector('[data-act="play"]');
    let acc = 0;
    const player = animator(figure.querySelector("canvas"), (dt) => {
      acc += dt;
      if (acc < 0.9) return true;
      acc = 0;
      const k = ctl.get("k");
      if (k >= KMAX) return false;
      ctl.set("k", k + 1);
      return k + 1 < KMAX;
    }, playButton(playBtn));
    const start = () => { if (ctl.get("k") >= KMAX) ctl.set("k", 0); acc = 0; player.play(); };
    render();
    if (!reduceMotion) { ctl.set("k", 0); start(); }
  }

  /* ------------------------------------------------------------------ */
  /* Part 2: the two-move QP in the plane                               */
  /* ------------------------------------------------------------------ */
  // Points d with d^T H2 d = r^2 (via the upper Cholesky factor of H2).
  function ellipse(center, r, n = 120) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const a = 2 * Math.PI * i / n;
      const dv = r * Math.sin(a) / Math.sqrt(5 / 3);
      const du = (r * Math.cos(a) - dv / Math.sqrt(3)) / Math.sqrt(3);
      pts.push([center[0] + du, center[1] + dv]);
    }
    return pts;
  }

  function initBoxQP(figure) {
    const ctl = controls(figure, () => render());
    const render = bindFigure(figure, ({ w, h, C, narrow, pen: P }) => {
      const x = ctl.get("x");
      const pad = { l: narrow ? 34 : 42, r: 12, t: 26, b: 40 };
      const S = scale({ x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b }, [-2.7, 2.7], [-1.55, 1.55], true);
      const free = [-3 * x / 5, -x / 5], opt = optimalPair(x);
      const dd = [opt[0] - free[0], opt[1] - free[1]];
      const touch = Math.sqrt(3 * dd[0] ** 2 + 2 * dd[0] * dd[1] + 2 * dd[1] ** 2);
      const map = (pts) => pts.map(([a, c]) => [S.X(a), S.Y(c)]);

      P.axes(S, { xt: [-2, -1, 0, 1, 2], yt: [-1, 0, 1], xlab: "u_{0}", ylab: "u_{1}", xAt: 0, yAt: 0 });
      P.rect(S.X(-1), S.Y(1), 2 * S.sx, 2 * S.sy, C.goldSoft, C.gold, 1.8);
      P.text("feasible set C", S.X(-1) + 6, S.Y(1) + 13, { color: C.gold, size: 12 });

      P.clip(S, () => {
        for (const r of [0.6, 1.2, 1.8, 2.4, 3.0, 3.6, 4.2]) P.line(map(ellipse(free, r)), C.border, 1.2);
        if (touch > 1e-6) P.line(map(ellipse(free, touch)), C.coral, 2);
      });

      // Active faces and the normal cone at the optimum.
      const active = opt.map((v) => (Math.abs(v) >= 1 - 1e-9 ? Math.sign(v) : 0));
      const nActive = active.filter(Boolean).length;
      if (active[0]) P.line([[S.X(active[0]), S.Y(-1)], [S.X(active[0]), S.Y(1)]], C.coral, 3);
      if (active[1]) P.line([[S.X(-1), S.Y(active[1])], [S.X(1), S.Y(active[1])]], C.coral, 3);
      const g = grad2(opt, x), gn = Math.hypot(g[0], g[1]);
      if (nActive && gn > 1e-6) {
        const len = 0.62;
        const tip = [opt[0] - g[0] / gn * len, opt[1] - g[1] / gn * len];
        if (nActive === 2) {
          const R = 0.55 * S.sx, cx = S.X(opt[0]), cy = S.Y(opt[1]);
          const a0 = Math.atan2(0, active[0]), a1 = Math.atan2(-active[1], 0);
          P.ctx.beginPath(); P.ctx.moveTo(cx, cy);
          const lo = Math.min(a0, a1), hi = Math.max(a0, a1);
          if (hi - lo > Math.PI) P.ctx.arc(cx, cy, R, hi, lo + 2 * Math.PI); else P.ctx.arc(cx, cy, R, lo, hi);
          P.ctx.closePath(); P.ctx.fillStyle = C.coralSoft; P.ctx.fill();
        }
        P.arrow(S.X(opt[0]), S.Y(opt[1]), S.X(tip[0]), S.Y(tip[1]), C.coral, 2, 9);
        const dx = tip[0] - opt[0], dy = tip[1] - opt[1];
        P.text("−∇f(U*)", S.X(tip[0]) + (Math.abs(dx) > 0.2 ? Math.sign(dx) * 6 : 0), S.Y(tip[1]) + (Math.abs(dx) > 0.2 ? (dy > 0 ? -8 : 8) : (dy > 0 ? -12 : 13)),
          { color: C.coral, size: 13, align: Math.abs(dx) > 0.2 ? (dx > 0 ? "left" : "right") : "center" });
      }

      // Free minimum and optimum.
      if (touch > 1e-6) {
        P.dot(S.X(free[0]), S.Y(free[1]), 4.5, C.bg, C.muted, 2);
        P.text("free minimum", S.X(free[0]), S.Y(free[1]) - 14, { color: C.muted, size: 12, align: "center" });
      }
      P.dot(S.X(opt[0]), S.Y(opt[1]), 6, C.coral, C.bg, 2);
      const lx = opt[0] <= 0 ? 10 : -10;
      P.text("U*", S.X(opt[0]) + lx, S.Y(opt[1]) - 13, { color: C.coral, size: 14, align: opt[0] <= 0 ? "left" : "right" });

      const where = ["interior: ∇f(U*) = 0", "on an edge: one bound active", "at a corner: both bounds active"][nActive];
      return `x = ${fmt(x)} · U* = (${fmt(opt[0])}, ${fmt(opt[1])}) · free minimum (${fmt(free[0])}, ${fmt(free[1])}) · ${where}`;
    });
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Part 3: saturation of one input and its multipliers                */
  /* ------------------------------------------------------------------ */
  function initSaturation(figure) {
    const ctl = controls(figure, () => render());
    const render = bindFigure(figure, ({ w, h, C, narrow, pen: P }) => {
      const c = ctl.get("c"), u = clip(c), f = (v) => 0.5 * (v - c) ** 2;
      const lamMinus = Math.max(0, -1 - c), lamPlus = Math.max(0, c - 1);
      const pad = { l: narrow ? 34 : 42, r: 12, t: 28, b: 40 }, gap = 40;
      const inner = h - pad.t - pad.b - gap, hTop = inner * 0.62;
      const xr = [-2.3, 2.3];
      const top = scale({ x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: hTop }, xr, [-0.12, 2.1]);
      const bot = scale({ x: pad.l, y: pad.t + hTop + gap, w: w - pad.l - pad.r, h: inner - hTop }, xr, [-0.08, 1.4]);
      const xt = [-2, -1, 0, 1, 2];

      // Feasible interval as a band through the upper panel.
      P.rect(top.X(-1), top.top, 2 * top.sx, top.bottom - top.top, C.goldSoft);
      P.axes(top, { xt, yt: [0, 1, 2], ylab: "f(u) = ½(u − c)²", xlab: "u", xTickLabels: false, yAt: 0 });
      P.text("feasible [−1, 1]", top.X(0), top.top + 10, { color: C.gold, size: 12, align: "center" });

      const curve = (a, b2) => Array.from({ length: 121 }, (_, i) => { const v = a + (b2 - a) * i / 120; return [top.X(v), top.Y(f(v))]; });
      P.clip(top, () => {
        P.line(curve(-2.3, 2.3), C.muted, 1.4, [4, 4]);
        P.line(curve(-1, 1), C.gold, 2.8);
        // Tangent at the optimum: its slope is f'(u*).
        const s = u - c, half = 0.55;
        P.line([[top.X(u - half), top.Y(f(u) - s * half)], [top.X(u + half), top.Y(f(u) + s * half)]], C.coral, 1.6);
      });
      P.dot(top.X(c), top.Y(0), 4.5, C.bg, C.muted, 2);
      P.text("c", top.X(c), top.Y(0) + 15, { color: C.muted, size: 13, align: "center" });
      P.dot(top.X(u), top.Y(f(u)), 6, C.coral, C.bg, 2);
      const side = u >= 0 ? 1 : -1;
      P.text("u*", top.X(u) + side * 9, top.Y(f(u)) - 18, { color: C.coral, size: 14, align: side > 0 ? "left" : "right" });

      // Multipliers as functions of c.
      P.axes(bot, { xt, yt: [0, 1], ylab: "multipliers", xlab: "free minimizer c", xTickLabels: true });
      const hinge = (fn) => Array.from({ length: 93 }, (_, i) => { const v = -2.3 + 4.6 * i / 92; return [bot.X(v), bot.Y(fn(v))]; });
      P.line(hinge((v) => Math.max(0, -1 - v)), C.blue, 2.4);
      P.line(hinge((v) => Math.max(0, v - 1)), C.coral, 2.4);
      P.text("λ^{−} (lower bound)", bot.X(-2.2), bot.Y(1.3) + 4, { color: C.blue, size: 12 });
      P.text("λ^{+} (upper bound)", bot.X(2.2), bot.Y(1.3) + 4, { color: C.coral, size: 12, align: "right" });
      P.line([[bot.X(c), bot.top], [bot.X(c), bot.bottom]], C.muted, 1, [3, 3]);
      P.dot(bot.X(c), bot.Y(Math.max(lamMinus, lamPlus)), 5, lamMinus > 0 ? C.blue : C.coral, C.bg, 2);

      const region = c < -1 ? "lower bound active, λ⁻ > 0" : c > 1 ? "upper bound active, λ⁺ > 0"
        : Math.abs(Math.abs(c) - 1) < 1e-9 ? "bound active with zero multiplier" : "interior, both multipliers zero";
      return `c = ${fmt(c)} · u* = ${fmt(u)} · λ⁻ = ${fmt(lamMinus)} · λ⁺ = ${fmt(lamPlus)} · ${region}`;
    }, {
      onPlay: () => (player.running ? player.pause() : player.play()),
      onReset: () => { player.pause(); ctl.set("c", 1.3); },
    });
    let dir = 1;
    const player = animator(figure.querySelector("canvas"), (dt) => {
      let c = ctl.get("c") + dir * dt * 0.8;
      if (c > 2) { c = 2; dir = -1; }
      if (c < -2) { c = -2; dir = 1; }
      ctl.set("c", c);
      return true;
    }, playButton(figure.querySelector('[data-act="play"]')));
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Part 4: a certified interval for the first move                    */
  /* ------------------------------------------------------------------ */
  function initStopping(figure) {
    const ctl = controls(figure, () => render());
    const STEP = 0.4;
    const run = (x, n) => {
      const path = [[0, 0]];
      for (let i = 0; i < n; i++) {
        const u = path.at(-1), g = grad2(u, x);
        path.push(u.map((v, j) => clip(v - STEP * g[j])));
      }
      return path;
    };
    const render = bindFigure(figure, ({ w, h, C, narrow, pen: P }) => {
      const x = ctl.get("x"), n = ctl.get("n"), eps = ctl.get("eps");
      const path = run(x, n), U = path.at(-1), g = grad2(U, x);
      const gap = g.reduce((s, gi, i) => s + gi * (U[i] + Math.sign(gi)), 0);
      const R = Math.sqrt(2 * Math.max(0, gap) / minCurvature);
      const lo = clip(U[0] - R), hi = clip(U[0] + R);
      const err = Math.max(U[0] - lo, hi - U[0]);
      const ok = err <= eps;
      const opt = optimalPair(x);

      const pad = { l: narrow ? 34 : 42, r: 12, t: 24, b: 24 };
      const S = scale({ x: pad.l, y: pad.t, w: w - pad.l - pad.r, h: h - pad.t - pad.b }, [-1.75, 1.75], [-1.95, 1.45], true);
      const lineY = -1.62;
      P.axes({ ...S, bottom: S.Y(-1.3) }, { xt: [-1, 0, 1], yt: [-1, 0, 1], ylab: "u_{1}", xAt: 0, yAt: 0, xTickLabels: false, grid: false });
      P.rect(S.X(-1), S.Y(1), 2 * S.sx, 2 * S.sy, C.goldSoft, C.gold, 1.6);
      P.text("u_{0}", S.X(1.75), S.Y(0) - 10, { color: C.muted, size: 13, align: "right" });

      // Ball that must contain u*, and its part inside the box.
      P.clip({ left: S.X(-1.75), right: S.X(1.75), top: S.Y(1.45), bottom: S.Y(-1.3) }, () => {
        P.ctx.beginPath(); P.ctx.arc(S.X(U[0]), S.Y(U[1]), R * S.sx, 0, 2 * Math.PI);
        P.ctx.fillStyle = C.blueSoft; P.ctx.fill();
        P.ctx.strokeStyle = C.blue; P.ctx.lineWidth = 1.6; P.ctx.stroke();
      });
      // Iterates of projected gradient.
      const pts = path.map(([a, c]) => [S.X(a), S.Y(c)]);
      P.line(pts, C.muted, 1.4);
      pts.slice(0, -1).forEach(([a, c]) => P.dot(a, c, 2.8, C.muted));
      P.text("start 0", S.X(0) + 7, S.Y(0) - 11, { color: C.muted, size: 12 });
      P.dot(S.X(U[0]), S.Y(U[1]), 5.5, C.coral, C.bg, 2);
      P.dot(S.X(opt[0]), S.Y(opt[1]), 8, null, C.gold, 2.2);
      P.text(`iterate ${n}`, S.X(U[0]) + (U[0] < 0.3 ? 10 : -10), S.Y(U[1]) + 16, { color: C.coral, size: 12, align: U[0] < 0.3 ? "left" : "right" });
      P.text("u*", S.X(opt[0]) + (opt[0] < 0.3 ? 10 : -10), S.Y(opt[1]) - 12, { color: C.gold, size: 13, align: opt[0] < 0.3 ? "left" : "right" });
      if (R * S.sx > 24 && U[1] + R < 1.3) P.text(`ball of radius ${fmt(R, 3)}`, S.X(U[0]), S.Y(U[1] + R) - 10, { color: C.blue, size: 12, align: "center" });

      // Number line for the first input.
      const Y = S.Y(lineY);
      P.line([[S.X(-1), Y], [S.X(1), Y]], C.border, 1.5);
      for (const v of [-1, 0, 1]) {
        P.line([[S.X(v), Y - 4], [S.X(v), Y + 4]], C.muted, 1.2);
        P.text(fmtTick(v), S.X(v), Y + 15, { color: C.muted, size: 12, weight: 500, align: "center", mono: true, halo: false });
      }
      P.line([[S.X(U[0]), S.Y(U[1])], [S.X(U[0]), Y]], C.coral, 1, [2, 3]);
      // Tolerance bracket around the applied value.
      const e0 = S.X(Math.max(-1.7, U[0] - eps)), e1 = S.X(Math.min(1.7, U[0] + eps));
      P.line([[e0, Y - 9], [e0, Y - 13], [e1, Y - 13], [e1, Y - 9]], C.coral, 1.6);
      P.line([[S.X(lo), Y], [S.X(hi), Y]], C.blue, 6);
      P.dot(S.X(opt[0]), Y, 3.5, C.gold);
      P.text(ok ? "interval inside ±ε: stop" : "interval wider than ±ε: continue", S.X(-1.7), Y - 24,
        { color: ok ? C.coral : C.muted, size: 12 });
      P.text("u_{0} axis", S.X(1.72), Y, { color: C.muted, size: 12, align: "right" });

      const lower = Math.floor(lo * 1e4) / 1e4, upper = Math.ceil(hi * 1e4) / 1e4, bound = Math.ceil(err * 1e4) / 1e4;
      return `gap G = ${gap.toPrecision(3)} · u₀* ∈ [${fmt(lower, 4)}, ${fmt(upper, 4)}] · |u₀ − u₀*| ≤ ${fmt(bound, 4)} · ${ok ? "certified within ε" : "not yet certified"}`;
    }, {
      onPlay: () => (player.running ? player.pause() : start()),
      onReset: () => { player.pause(); ctl.set("n", 0); },
      onStep: () => { player.pause(); ctl.set("n", Math.min(12, ctl.get("n") + 1)); },
    });
    let acc = 0;
    const player = animator(figure.querySelector("canvas"), (dt) => {
      acc += dt;
      if (acc < 0.8) return true;
      acc = 0;
      const n = ctl.get("n");
      if (n >= 12) return false;
      ctl.set("n", n + 1);
      return n + 1 < 12;
    }, playButton(figure.querySelector('[data-act="play"]')));
    const start = () => { if (ctl.get("n") >= 12) ctl.set("n", 0); acc = 0; player.play(); };
    render();
  }

  const figures = { horizon: initHorizon, "box-qp": initBoxQP, saturation: initSaturation, stopping: initStopping };
  for (const figure of document.querySelectorAll("[data-mpc-fig]")) {
    const init = figures[figure.dataset.mpcFig];
    if (init) init(figure);
  }

  /* ------------------------------------------------------------------ */
  /* Residual demos used by notes/vi-residual-error-bounds/             */
  /* (interface kept: [data-math-demo], .vi-value readouts, NotePlots)  */
  /* ------------------------------------------------------------------ */
  const format = (x, digits = 2) => Number(x.toFixed(digits)).toFixed(digits);

  function residualDemo(makePlot, canvas, [point, step], operator) {
    const plot = makePlot(canvas, [-0.12, 1.14, -0.12, 1.18], { equalUnits: false });
    if (!plot) return "";
    const { ink, axes, path, label, dot } = plot;
    const value = operator === "cubic" ? (v) => v ** 3 : (v) => 0.25 * v;
    const map = (v) => step * value(v);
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

  function conditioningDemo(makePlot, canvas, [mu, angle]) {
    const plot = makePlot(canvas, [-1.27, 1.27, -1.25, 1.25]);
    if (!plot) return "";
    const { ink, axes, circle, path, arrow, dot, label } = plot;
    const bearing = angle * Math.PI / 180;
    const v = [Math.cos(bearing), Math.sin(bearing)];
    const r = [mu * v[0], v[1]];
    const image = Array.from({ length: 121 }, (_, i) => {
      const phase = i * Math.PI / 60;
      return [mu * Math.cos(phase), Math.sin(phase)];
    });
    axes();
    circle([0, 0], 1, ink.gold);
    path(image, ink.blue, 1.8, true);
    arrow([0, 0], v, ink.gold);
    arrow([0, 0], r, ink.blue);
    dot(v, ink.gold);
    dot(r, ink.blue, 3);
    if (Math.hypot(v[0] - r[0], v[1] - r[1]) < 0.12) {
      label(v, "x and r₁", ink.text, 8, -8);
    } else {
      label(v, "x", ink.gold, 7, -10);
      label(r, "r₁", ink.blue, -16, 20);
    }
    const residual = Math.hypot(...r);
    return `Distance = 1.00 · ‖r₁‖ = ${format(residual, 3)} · Distance bound ‖r₁‖/μ = ${format(residual / mu, 3)}`;
  }

  const legacy = { "residual-scale": residualDemo, conditioning: conditioningDemo };
  for (const figure of document.querySelectorAll("[data-math-demo]")) {
    const render = legacy[figure.dataset.mathDemo];
    if (!render || !window.NotePlots) continue;
    const { makePlot } = window.NotePlots;
    const canvas = figure.querySelector("canvas");
    const sliders = Array.from(figure.querySelectorAll("input[type=range]"), (input) => ({
      input, readout: input.parentElement.querySelector(".vi-value"),
    }));
    const status = figure.querySelector("[data-status]");
    const select = figure.querySelector("select");
    const draw = () => {
      const values = sliders.map(({ input, readout }) => {
        if (readout) readout.textContent = format(input.valueAsNumber, Number(input.dataset.digits ?? 2));
        return input.valueAsNumber;
      });
      const summary = render(makePlot, canvas, values, select?.value);
      if (status && status.textContent !== summary) status.textContent = summary;
    };
    figure.addEventListener("input", draw);
    figure.addEventListener("change", draw);
    new ResizeObserver(draw).observe(canvas);
    window.addEventListener("themechange", draw);
    draw();
  }
})();
