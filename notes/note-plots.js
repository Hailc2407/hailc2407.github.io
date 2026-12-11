/* Canvas drawing primitives for the interactive math notes.
   makePlot keeps its original behaviour; the helpers after `axes` and the
   `padding` option were added later and are used by the VI figures. */
(() => {
  "use strict";

  const reducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function makePlot(canvas, bounds, { equalUnits = true, padding } = {}) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return null;
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    const style = getComputedStyle(canvas);
    const color = (name) => style.getPropertyValue(name).trim();
    const dark = document.documentElement.dataset.theme === "dark";
    const ink = {
      text: color("--text"), muted: color("--muted"), border: color("--border"),
      coral: color("--coral"), gold: color("--gold"), shade: color("--gold-soft"),
      blue: dark ? "#75c4eb" : "#2b7299",
      // added: further tokens for the newer figures
      text2: color("--text-2"), faint: color("--faint"), bg: color("--bg"), surface: color("--surface"),
      borderSoft: color("--border-soft"), coralSoft: color("--coral-soft"), goldSoft: color("--gold-soft"),
      blueSoft: dark ? "rgba(117, 196, 235, 0.14)" : "rgba(43, 114, 153, 0.1)",
      warm: dark ? "#ff9f80" : "#c2410c",
      warmSoft: dark ? "rgba(255, 159, 128, 0.2)" : "rgba(194, 65, 12, 0.12)",
      dark,
    };
    const [left, right, bottom, top] = bounds;
    const [padLeft, padRight, padTop, padBottom] = padding || [21, 21, 21, 21];
    const boxWidth = width - padLeft - padRight;
    const boxHeight = height - padTop - padBottom;
    const unitX = boxWidth / (right - left);
    const unitY = boxHeight / (top - bottom);
    const xScale = equalUnits ? Math.min(unitX, unitY) : unitX;
    const yScale = equalUnits ? xScale : unitY;
    const centerX = padLeft + boxWidth / 2;
    const centerY = padTop + boxHeight / 2;
    const coords = ([x, y]) => [
      centerX + (x - (left + right) / 2) * xScale,
      centerY - (y - (top + bottom) / 2) * yScale,
    ];
    // Visible data window (larger than `bounds` when units are equal).
    const view = [
      (left + right) / 2 - (centerX) / xScale, (left + right) / 2 + (width - centerX) / xScale,
      (top + bottom) / 2 - (height - centerY) / yScale, (top + bottom) / 2 + centerY / yScale,
    ];

    function path(points, stroke, lineWidth = 2, dashed = false) {
      ctx.beginPath();
      const [first, ...rest] = points.map(coords);
      ctx.moveTo(...first);
      rest.forEach((point) => ctx.lineTo(...point));
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash(dashed ? (Array.isArray(dashed) ? dashed : [4, 4]) : []);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function arrow(from, to, stroke, lineWidth = 2, head = 9) {
      const [startX, startY] = coords(from);
      const [x, y] = coords(to);
      const span = Math.hypot(x - startX, y - startY);
      if (span < 8) {
        path([from, to], stroke, lineWidth);
        return;
      }
      const bearing = Math.atan2(y - startY, x - startX);
      const tip = Math.min(head, span * 0.45);
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(x - tip * 0.7 * Math.cos(bearing), y - tip * 0.7 * Math.sin(bearing));
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.lineCap = "butt";
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (const tilt of [-0.42, 0.42]) {
        ctx.lineTo(x - tip * Math.cos(bearing + tilt), y - tip * Math.sin(bearing + tilt));
      }
      ctx.closePath();
      ctx.fillStyle = stroke;
      ctx.fill();
    }

    function circle(point, radius, stroke, fill) {
      ctx.beginPath();
      ctx.ellipse(...coords(point), radius * xScale, radius * yScale, 0, 0, 2 * Math.PI);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    function dot(point, fill, radius = 4) {
      ctx.beginPath();
      ctx.arc(...coords(point), radius, 0, 2 * Math.PI);
      ctx.fillStyle = fill;
      ctx.fill();
    }

    function label(point, value, fill = ink.text, dx = 7, dy = -10) {
      const [x, y] = coords(point);
      ctx.font = "600 13px Inter, system-ui, sans-serif";
      ctx.fillStyle = fill;
      const maxX = width - ctx.measureText(value).width - 4;
      ctx.fillText(value, Math.max(4, Math.min(maxX, x + dx)), Math.max(14, Math.min(height - 4, y + dy)));
    }

    function rect(x0, x1, y0, y1, fill) {
      const [x, y] = coords([x0, y1]);
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, (x1 - x0) * xScale, (y1 - y0) * yScale);
    }

    function axes(xLabel = "x₁", yLabel = "x₂") {
      path([[left, 0], [right, 0]], ink.border, 1.25);
      path([[0, bottom], [0, top]], ink.border, 1.25);
      label([right, 0], xLabel, ink.muted, 5, 15);
      label([0, top], yLabel, ink.muted, -21, -2);
    }

    /* ---------- Helpers added for the revised figures ---------- */

    // Filled polygon in data coordinates.
    function fill(points, color) {
      if (points.length < 3) return;
      ctx.beginPath();
      points.map(coords).forEach((point, i) => (i ? ctx.lineTo(...point) : ctx.moveTo(...point)));
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    // Text with a background halo so it stays readable over lines.
    // options: color, size, weight, align ("left" | "center" | "right"), dx, dy, halo, mono
    function text(point, value, options = {}) {
      const {
        color: fillColor = ink.text, size = 13, weight = 600, align = "left",
        dx = 0, dy = 0, halo = true, mono = false, baseline = "middle",
      } = options;
      const [x0, y0] = coords(point);
      ctx.font = `${weight} ${size}px ${mono ? '"JetBrains Mono", ui-monospace, monospace' : "Inter, system-ui, sans-serif"}`;
      const textWidth = ctx.measureText(value).width;
      const offset = align === "center" ? textWidth / 2 : align === "right" ? textWidth : 0;
      const x = Math.max(3 + offset, Math.min(width - 3 - textWidth + offset, x0 + dx));
      const y = Math.max(size * 0.6 + 2, Math.min(height - size * 0.6 - 2, y0 + dy));
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      if (halo) {
        ctx.lineWidth = 4;
        ctx.lineJoin = "round";
        ctx.strokeStyle = ink.bg;
        ctx.strokeText(value, x, y);
        ctx.lineJoin = "miter";
      }
      ctx.fillStyle = fillColor;
      ctx.fillText(value, x, y);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }

    // Clip later drawing to a polygon or disk, run `draw`, then restore.
    function clipped(shape, draw) {
      ctx.save();
      ctx.beginPath();
      if (shape.radius !== undefined) {
        ctx.ellipse(...coords(shape.center), shape.radius * xScale, shape.radius * yScale, 0, 0, 2 * Math.PI);
      } else {
        shape.map(coords).forEach((point, i) => (i ? ctx.lineTo(...point) : ctx.moveTo(...point)));
        ctx.closePath();
      }
      ctx.clip();
      draw();
      ctx.restore();
    }

    // The visible part of the half-plane {y : <normal, y - point> >= 0} as a polygon.
    function halfPlane(normal, point) {
      const [x0, x1, y0, y1] = view;
      const corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      const side = (p) => normal[0] * (p[0] - point[0]) + normal[1] * (p[1] - point[1]);
      const out = [];
      corners.forEach((p, i) => {
        const q = corners[(i + 1) % 4];
        const sp = side(p);
        const sq = side(q);
        if (sp >= 0) out.push(p);
        if (sp * sq < 0) {
          const t = sp / (sp - sq);
          out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
        }
      });
      return out;
    }

    // Arc marking the angle at `center` from direction a to direction b (data coordinates).
    function angleArc(center, a, b, radiusPx, stroke, lineWidth = 1.5) {
      const [cx, cy] = coords(center);
      const start = Math.atan2(-a[1] * yScale, a[0] * xScale);
      let end = Math.atan2(-b[1] * yScale, b[0] * xScale);
      let delta = end - start;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      end = start + delta;
      ctx.beginPath();
      ctx.arc(cx, cy, radiusPx, start, end, delta < 0);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      const middle = start + delta / 2;
      return [cx + (radiusPx + 12) * Math.cos(middle), cy + (radiusPx + 12) * Math.sin(middle)];
    }

    // Text at a pixel position (used with angleArc).
    function textAt([x, y], value, color, size = 12) {
      ctx.font = `600 ${size}px Inter, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 4;
      ctx.strokeStyle = ink.bg;
      ctx.strokeText(value, x, y);
      ctx.fillStyle = color;
      ctx.fillText(value, x, y);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }

    // Ring marker (for a solution point).
    function ring(point, stroke, radius = 7, lineWidth = 2) {
      ctx.beginPath();
      ctx.arc(...coords(point), radius, 0, 2 * Math.PI);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    // Grid lines with tick labels for chart-like figures.
    // xticks / yticks: arrays of [value, label]; xLabel / yLabel: axis names.
    function grid({ xticks = [], yticks = [], xLabel = "", yLabel = "", frame = true } = {}) {
      const size = width < 480 ? 12 : 12.5;
      for (const [value, name] of yticks) {
        path([[left, value], [right, value]], ink.borderSoft || ink.border, 1);
        const [, y] = coords([left, value]);
        const [x] = coords([left, value]);
        ctx.font = `500 ${size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = ink.muted;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(name, x - 7, y);
      }
      for (const [value, name] of xticks) {
        const [x, y] = coords([value, bottom]);
        ctx.font = `500 ${size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = ink.muted;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(name, x, y + 7);
      }
      if (frame) {
        path([[left, top], [left, bottom], [right, bottom]], ink.border, 1.25);
      }
      ctx.font = `600 ${size}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = ink.muted;
      if (xLabel) {
        const [x, y] = coords([right, bottom]);
        ctx.textAlign = "right";
        ctx.textBaseline = "top";
        ctx.fillText(xLabel, x, y + 26);
      }
      if (yLabel) {
        const [x, y] = coords([left, top]);
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(yLabel, x - 4, y - 8);
      }
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }

    return {
      ink, path, arrow, circle, dot, label, rect, axes,
      ctx, width, height, coords, view, xScale, yScale,
      fill, text, clipped, halfPlane, angleArc, textAt, ring, grid,
    };
  }

  /* Animation loop that runs only while playing and while the element is on screen.
     tick(dt) returns false to stop; onState(running) updates the Play button. */
  function loop(element, tick, onState = () => {}) {
    let running = false;
    let visible = true;
    let frameId = 0;
    let last = 0;
    function frame(time) {
      frameId = 0;
      if (!running) return;
      if (!visible) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      if (tick(dt) === false) {
        running = false;
        last = 0;
        onState(false);
        return;
      }
      frameId = requestAnimationFrame(frame);
    }
    function kick() {
      if (running && visible && !frameId) {
        last = 0;
        frameId = requestAnimationFrame(frame);
      }
    }
    if ("IntersectionObserver" in window) {
      visible = false;
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        kick();
      }).observe(element);
    }
    return {
      play() { running = true; onState(true); kick(); },
      pause() { running = false; onState(false); },
      get running() { return running; },
    };
  }

  window.NotePlots = { makePlot, loop, reducedMotion };
})();
