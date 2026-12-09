/* Interactive figures for the energy community MPC notes. */
(() => {
  "use strict";

  const allocation = document.querySelector("[data-allocation]");
  if (allocation) {
    const slider = allocation.querySelector("input");
    const retailer = allocation.querySelector("[data-retail-energy]");
    const prosumer = allocation.querySelector("[data-local-energy]");
    const share = allocation.querySelector(".mpc-energy-bar span");
    const status = allocation.querySelector("[data-allocation-status]");
    const total = 4;
    const showAllocation = () => {
      const local = slider.valueAsNumber;
      const retail = total - local;
      retailer.textContent = `${retail} kWh`;
      prosumer.textContent = `${local} kWh`;
      share.style.width = `${retail / total * 100}%`;
      status.textContent = `Retailer ${retail} kWh + prosumer ${local} kWh = ${total} kWh.`;
    };
    slider.addEventListener("input", showAllocation);
    showAllocation();
  }

  const horizon = document.querySelector("[data-horizon]");
  if (horizon) {
    const time = horizon.querySelector("input");
    const slots = [...horizon.querySelectorAll("li strong")];
    const showSlots = () => {
      slots.forEach((label, offset) => {
        label.textContent = `Slot ${time.valueAsNumber + offset}`;
      });
    };
    time.addEventListener("input", showSlots);
    showSlots();
  }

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

  const example = document.querySelector("[data-qp-steps]");
  if (!example) return;

  const canvas = example.querySelector("canvas");
  const steps = example.querySelector("input");
  const status = example.querySelector("[data-qp-status]");
  const context = canvas.getContext("2d");
  if (!context) return;

  function drawQuadratic() {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 100 || height < 100) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    const styles = getComputedStyle(canvas);
    const color = (name) => styles.getPropertyValue(name).trim();
    const unit = Math.min(width - 62, height - 65) / 4.15;
    const x = (a) => (width - 4 * unit) / 2 + a * unit;
    const y = (b) => height - 34 - b * unit;

    function path(points, ink, { fill, weight = 2, dash = [] } = {}) {
      context.beginPath();
      points.forEach(([a, b], index) => {
        if (index === 0) context.moveTo(x(a), y(b));
        else context.lineTo(x(a), y(b));
      });
      if (fill) {
        context.closePath();
        context.fillStyle = fill;
        context.fill();
      }
      context.strokeStyle = ink;
      context.lineWidth = weight;
      context.setLineDash(dash);
      context.stroke();
      context.setLineDash([]);
    }

    function dot([a, b], ink, radius, ring = false) {
      context.beginPath();
      context.arc(x(a), y(b), radius, 0, 2 * Math.PI);
      context.lineWidth = 2;
      context.strokeStyle = ink;
      context.fillStyle = ink;
      if (ring) context.stroke();
      else context.fill();
    }

    function label(text, px, py, ink, align = "left") {
      context.font = "600 12px system-ui";
      context.fillStyle = ink;
      context.textAlign = align;
      context.fillText(text, px, py);
    }

    const muted = color("--muted");
    const accent = color("--coral");
    const iterate = color("--gold");
    const border = color("--border");
    const target = [3, 3];

    path([[0, 0], [4, 0], [0, 4]], border, { fill: color("--gold-soft") });
    if (unit > 31) label("Feasible", x(0.8), y(2.35), iterate);
    label("Sell (kWh)", x(4), y(0) + 26, muted, "right");
    label("Store (kWh)", x(0) - 4, y(4) - 9, muted);
    label("4", x(0) - 8, y(4) + 4, muted, "right");
    label("0", x(0) - 5, y(0) + 15, muted, "right");
    label("4", x(4), y(0) + 14, muted, "center");
    dot(target, muted, 5);
    dot([2, 2], accent, 8, true);

    const count = steps.valueAsNumber;
    let plan = [0.4, 0.6];
    dot(plan, iterate, 4);
    for (let k = 0; k < count; k++) {
      const trial = plan.map((value) => value + 0.4 * (3 - value));
      // The trial points have positive coordinates. If their sum exceeds four,
      // their nearest feasible points lie on the diagonal edge of the triangle.
      const excess = Math.max(0, (trial[0] + trial[1] - 4) / 2);
      const projected = trial.map((value) => value - excess);
      path([plan, trial], iterate);
      if (excess > 0) {
        dot(trial, muted, 3);
        path([trial, projected], muted, { dash: [4, 4] });
      }
      plan = projected;
    }
    dot(plan, iterate, 5);
    status.textContent = `Step ${count} · Sell ${plan[0].toFixed(2)} kWh · Store ${plan[1].toFixed(2)} kWh`;
  }

  steps.addEventListener("input", drawQuadratic);
  window.addEventListener("themechange", drawQuadratic);
  new ResizeObserver(drawQuadratic).observe(canvas);
  drawQuadratic();
})();
