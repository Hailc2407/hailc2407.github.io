/* Canvas drawing primitives for the interactive math notes. */
(() => {
  "use strict";

  function makePlot(canvas, bounds, { equalUnits = true } = {}) {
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
    const ink = {
      text: color("--text"), muted: color("--muted"), border: color("--border"),
      coral: color("--coral"), gold: color("--gold"), shade: color("--gold-soft"),
      blue: document.documentElement.dataset.theme === "dark" ? "#75c4eb" : "#2b7299",
    };
    const [left, right, bottom, top] = bounds;
    const unitX = (width - 42) / (right - left);
    const unitY = (height - 42) / (top - bottom);
    const xScale = equalUnits ? Math.min(unitX, unitY) : unitX;
    const yScale = equalUnits ? xScale : unitY;
    const coords = ([x, y]) => [
      width / 2 + (x - (left + right) / 2) * xScale,
      height / 2 - (y - (top + bottom) / 2) * yScale,
    ];

    function path(points, stroke, lineWidth = 2, dashed = false) {
      ctx.beginPath();
      const [first, ...rest] = points.map(coords);
      ctx.moveTo(...first);
      rest.forEach((point) => ctx.lineTo(...point));
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash(dashed ? [4, 4] : []);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function arrow(from, to, stroke) {
      path([from, to], stroke);
      const [startX, startY] = coords(from);
      const [x, y] = coords(to);
      if (Math.hypot(x - startX, y - startY) < 8) return;
      const bearing = Math.atan2(y - startY, x - startX);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (const tilt of [-0.48, 0.48]) {
        ctx.lineTo(x - 9 * Math.cos(bearing + tilt), y - 9 * Math.sin(bearing + tilt));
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

    return { ink, path, arrow, circle, dot, label, rect, axes };
  }

  window.NotePlots = { makePlot };
})();
