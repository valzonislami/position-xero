export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const outline = [
  [0, 0],
  [0.34, 0],
  [0.5, 0.16],
  [0.66, 0],
  [1, 0],
  [1, 0.34],
  [0.84, 0.5],
  [1, 0.66],
  [1, 1],
  [0.66, 1],
  [0.5, 0.84],
  [0.34, 1],
  [0, 1],
  [0, 0.66],
  [0.16, 0.5],
  [0, 0.34],
];

type Context = CanvasRenderingContext2D;
function xPath(ctx: Context, w: number, h: number) {
  ctx.beginPath();
  for (const [x, y] of outline) ctx.lineTo(x * w, y * h);
  ctx.closePath();
}

function letters(ctx: Context, h: number, progress = 1, outro = false) {
  const stroke = h * 0.22;
  ctx.save();
  for (const [i, ratio] of [1.1, 0.9, 0.95, 1].entries()) {
    const width = ratio * h;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, h * (!i ? 1 : clamp(progress * 3.2 - i * 0.7)));
    ctx.clip();
    if (!i) {
      if (outro) {
        ctx.beginPath();
        for (const [x, y] of [
          [0, 0],
          [0.3, 0],
          [0.5, 0.34],
          [0.7, 0],
          [1, 0],
          [0.65, 0.5],
          [1, 1],
          [0.7, 1],
          [0.5, 0.66],
          [0.3, 1],
          [0, 1],
          [0.35, 0.5],
        ])
          ctx.lineTo(x * width, y * h);
        ctx.closePath();
      } else xPath(ctx, width, h);
      ctx.fill();
    } else {
      ctx.fillRect(0, 0, width, stroke);
      ctx.fillRect(0, 0, stroke, h);
      if (i !== 2) ctx.fillRect(0, h - stroke, width, stroke);
      if (i !== 3)
        ctx.fillRect(
          0,
          (h - stroke) / 2,
          i === 1 ? width * 0.82 : width,
          stroke,
        );
      if (i > 1) ctx.fillRect(width - stroke, 0, stroke, i === 3 ? h : h / 2);
      if (i === 2) {
        ctx.beginPath();
        ctx.moveTo(width * 0.45, h / 2);
        ctx.lineTo(width * 0.45 + stroke, h / 2);
        ctx.lineTo(width, h);
        ctx.lineTo(width - stroke, h);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.translate(width + h * 0.2, 0);
  }
  ctx.restore();
}

export function wordmark() {
  const canvas = document.createElement("canvas");
  canvas.width = 2408;
  canvas.height = 500;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.scale(2, 2);
  ctx.translate((1204 - 190 * 4.55) / 2, 30);
  letters(ctx, 190);
  return canvas;
}
export function worksPattern() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 704;
  const ctx = c.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  for (let i = 0; i < 16; i++) {
    ctx.font = [
      "700 126px Archivo",
      "400 110px IBM Plex Mono",
      "600 122px Archivo",
      "200 106px Inter",
      "700 112px Archivo",
    ][i % 5];
    ctx.letterSpacing = [3, 17, 1, 12, 5][i % 5] + "px";
    ctx.globalAlpha = [1, 0.7, 0.9, 0.56, 0.64][i % 5];
    const x = ((i % 4) + 0.5) * 512,
      y = (Math.floor(i / 4) + 0.5) * 176;
    if (i % 3 === 1) ctx.strokeText("WORKS", x, y, 490);
    else ctx.fillText("WORKS", x, y, 490);
  }
  return c;
}

function size(c: HTMLCanvasElement) {
  const d = Math.min(devicePixelRatio, 2);
  c.width = Math.round(c.clientWidth * d);
  c.height = Math.round(c.clientHeight * d);
  c.getContext("2d")!.setTransform(d, 0, 0, d, 0, 0);
}

export function startLoader(first: boolean) {
  const canvas = document.querySelector<HTMLCanvasElement>("#loading canvas")!;
  const caption = document.querySelector<HTMLElement>("#loading span")!;
  const ctx = canvas.getContext("2d")!;
  const start = performance.now();
  let id = 0;
  const ready = new Promise<void>((resolve) => {
    if (!first) {
      resolve();
      return;
    }
    size(canvas);
    function draw(now: number) {
      const t = clamp((now - start) / 1420);
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      const a = Math.min(w * 0.3, h * 0.32),
        b = a * 0.868;
      ctx.strokeStyle = "white";
      ctx.lineWidth = 0.65;
      ctx.globalAlpha = 0.23 * clamp(6 * t) * clamp(4 - 4 * t);
      for (const r of [0.22, 0.45]) {
        ctx.beginPath();
        ctx.arc(0, 0, a * r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (const y of [-b, -b * 0.34, 0, b * 0.34, b]) {
        ctx.beginPath();
        ctx.moveTo(-w / 2, y);
        ctx.lineTo(w / 2, y);
        ctx.stroke();
      }
      for (const slope of [-0.868, 0.868])
        for (const off of [-4, 0, 4]) {
          ctx.beginPath();
          ctx.moveTo(-w / 2, (-w * slope) / 2 + off);
          ctx.lineTo(w / 2, (w * slope) / 2 + off);
          ctx.stroke();
        }
      const r = 0.55 + 0.45 * clamp((t - 0.45) * 2.3);
      ctx.translate(-a * r, -b * r);
      xPath(ctx, 2 * a * r, 2 * b * r);
      ctx.globalAlpha = clamp((t - 0.21) * 3) * 0.8;
      ctx.setLineDash([8 * a]);
      ctx.lineDashOffset = (1 - clamp((t - 0.2) * 1.8)) * 8 * a;
      ctx.stroke();
      ctx.restore();
      caption.style.opacity = String(clamp(t * 5) * clamp((0.93 - t) * 5));
      caption.style.clipPath =
        "inset(0 " + (100 - clamp(t * 2) * 100) + "% 0 0)";
      if (t < 1) id = requestAnimationFrame(draw);
      else resolve();
    }
    id = requestAnimationFrame(draw);
  });
  return { ready, cancel: () => cancelAnimationFrame(id) };
}

export function extras() {
  const trail = document.createElement("canvas");
  trail.className = "binary-trail";
  trail.ariaHidden = "true";
  document.body.append(trail);
  const ctx = trail.getContext("2d")!;
  const outro = document.querySelector<HTMLCanvasElement>("#outro canvas")!,
    pen = outro.getContext("2d")!;
  const wrapper = document.getElementById("outro")!;
  const glyphs: {
    x: number;
    y: number;
    born: number;
    digit: string;
    orange: boolean;
    life: number;
  }[] = [];
  let px = 0,
    py = 0,
    started = 0,
    dirty = false;
  function move(e: PointerEvent) {
    const dx = e.clientX - px,
      dy = e.clientY - py,
      d = Math.hypot(dx, dy);
    px = e.clientX;
    py = e.clientY;
    if (
      d < 1 ||
      e.pointerType === "touch" ||
      scrollY >= wrapper.offsetTop ||
      innerWidth <= 768
    )
      return;
    for (let run = 0; run < Math.min(4, 1 + Math.floor(d / 16)); run++) {
      const x = px - (dx / d) * 40 + Math.random() * 45 - 22,
        y = py - (dy / d) * 40 + Math.random() * 45 - 22,
        orange = Math.random() < 0.12;
      for (let n = 0; n < 6; n++)
        glyphs.push({
          x,
          y: y + n * 13,
          orange,
          born: performance.now() + n * 26,
          life: 900 + Math.random() * 700,
          digit: Math.random() > 0.5 ? "1" : "0",
        });
    }
    if (glyphs.length > 620) glyphs.splice(0, glyphs.length - 620);
  }
  window.addEventListener("pointermove", move);
  function draw(now: number, light: boolean, section: string) {
    if (dirty || glyphs.length) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.font = "11px IBM Plex Mono";
      dirty = !!glyphs.length;
      for (let i = glyphs.length - 1; i >= 0; i--) {
        const g = glyphs[i],
          t = (now - g.born) / g.life;
        if (t > 1 || section === "footer") {
          glyphs.splice(i, 1);
          continue;
        }
        if (t < 0) continue;
        ctx.fillStyle = g.orange
          ? light
            ? "#bc440c"
            : "#ff6a1f"
          : t < 0.15
            ? light
              ? "#141b22"
              : "#f2f5f7"
            : light
              ? "#0a748a"
              : "#2ee6ff";
        ctx.globalAlpha = (1 - t) ** 2 * 0.8;
        ctx.fillText(g.digit, g.x, g.y);
      }
    }
    const top = wrapper.getBoundingClientRect().top;
    if (top > innerHeight) {
      started = 0;
      return;
    }
    if (!started && top < innerHeight - 300) started = now;
    const t = started ? (now - started) / 1000 : 0,
      w = outro.clientWidth,
      h = outro.clientHeight;
    const unit = Math.min(
      (w * (w > 768 ? 0.59 : 0.88)) / 4.55,
      h * (w > 768 ? 0.3 : 0.18),
    );
    const pos =
      0.5 +
      (w > 768 ? -0.14 : -0.44) * (0.5 - 0.5 * Math.cos(Math.PI * clamp(t)));
    pen.clearRect(0, 0, w, h);
    pen.save();
    pen.fillStyle = "black";
    pen.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) {
      const x = w * (0.24 + 0.1 * i + 0.06 * Math.sin(now / 3500 + i)),
        y = h * (0.5 + 0.16 * Math.sin(i + now / 4800));
      const gradient = pen.createRadialGradient(
        x,
        y,
        0,
        x,
        y,
        Math.min(w, h) * 0.32,
      );
      gradient.addColorStop(0, i % 2 ? "#2ee6ff22" : "#ff832415");
      gradient.addColorStop(1, "transparent");
      pen.fillStyle = gradient;
      pen.globalAlpha = clamp(t);
      pen.fillRect(0, 0, w, h);
    }
    pen.translate(w * pos, (h - unit) / 2);
    pen.strokeStyle = "#ffffff40";
    pen.lineWidth = 0.65;
    pen.globalAlpha = clamp(t - 1) * clamp(5 - t);
    for (let i = 0; i < 12; i++) {
      const x = (w * (i - 4.75)) / 12;
      pen.beginPath();
      pen.moveTo(x, -h * 0.25);
      pen.lineTo(x, unit + h * 0.25);
      pen.stroke();
    }
    for (const y of [0, 0.25, 0.5, 0.75, 1]) {
      pen.beginPath();
      pen.moveTo(0, unit * y);
      pen.lineTo(4.55 * unit * clamp((t - 1.1) / 1.6), unit * y);
      pen.stroke();
    }
    pen.globalAlpha = 1;
    pen.fillStyle = "#f2f5f7";
    letters(pen, unit, clamp((t - 1.1) / 3.97), true);
    pen.restore();
  }
  return {
    draw,
    resize: () => {
      size(outro);
      size(trail);
    },
    destroy: () => {
      window.removeEventListener("pointermove", move);
      trail.remove();
    },
  };
}
