import { useEffect, useRef } from "react";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import styles from "./OceanWaves.module.css";

/*
 * The sea behind the page for the One Piece palette only. Drawn on a canvas so it can
 * behave like water: several rows of swell from the horizon to the foreground, each made of
 * two slow sine waves, getting larger, faster and darker toward you
 * (perspective), with a lighter crest line, and a column of glitter
 * where the moon (or the sun, in light mode) catches the surface.
 */

const LAYERS = 8;

const hash = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const run = (canvas) => {
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let light = false;

  const resize = () => {
    W = window.innerWidth;
    H = Math.round(window.innerHeight * 0.34);
    /* the swell is soft, so it is drawn at half size and scaled up: a quarter of the pixels */
    dpr = 0.5;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.height = `${H}px`;
    canvas.style.width = `${W}px`;
    light = document.documentElement.dataset.theme === "light";
    if (reduced) draw(0);
  };

  /*
   * A wave surface: two long, slow sines. Nothing is sharpened or high-frequency, so every
   * row is a soft, rolling line; farther rows are shorter and shallower, nearer ones longer
   * and taller. All rows travel the same way at speeds that grow toward the viewer.
   */
  const surface = (x, t, i) => {
    const near = i / (LAYERS - 1);
    const len = 260 + near * 520;
    const amp = 2 + near * 9;
    const speed = 0.16 + near * 0.2;
    const a = (x / len) * Math.PI * 2 - t * speed + i * 2.1;
    const b = (x / (len * 1.7)) * Math.PI * 2 - t * speed * 0.7 + i * 0.9;
    return amp * Math.sin(a) + amp * 0.55 * Math.sin(b);
  };

  /* a smooth path through the points: quadratic curves between midpoints, no corners */
  const trace = (pts, joined = false) => {
    if (joined) ctx.lineTo(pts[0][0], pts[0][1]);
    else ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length - 1; k += 1) {
      const mx = (pts[k][0] + pts[k + 1][0]) / 2;
      const my = (pts[k][1] + pts[k + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[k][0], pts[k][1], mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  };

  const draw = (now) => {
    const t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const STEP = 28;
    const moonX = W * 0.72;

    for (let i = 0; i < LAYERS; i += 1) {
      const near = i / (LAYERS - 1);
      /* rows crowd together at the horizon and spread out toward the viewer */
      const baseY = H * (0.06 + 0.9 * Math.pow(near, 1.35));
      const pts = [];
      for (let x = -STEP; x <= W + STEP * 2; x += STEP) pts.push([x, baseY + surface(x, t, i)]);

      const top = baseY - 18;
      const g = ctx.createLinearGradient(0, top, 0, baseY + 90);
      if (light) {
        g.addColorStop(0, `rgba(${150 - near * 60}, ${196 - near * 50}, ${214 - near * 40}, ${0.5 + near * 0.15})`);
        g.addColorStop(1, `rgba(${60 - near * 20}, ${120 - near * 30}, ${160 - near * 30}, ${0.6 + near * 0.2})`);
      } else {
        g.addColorStop(0, `rgba(${48 - near * 24}, ${98 - near * 46}, ${146 - near * 66}, ${0.5 + near * 0.3})`);
        g.addColorStop(1, `rgba(${8}, ${28 - near * 10}, ${54 - near * 20}, ${0.85})`);
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], H + 4);
      trace(pts, true);
      ctx.lineTo(pts[pts.length - 1][0], H + 4);
      ctx.closePath();
      ctx.fill();

      /* the lit edge of each swell, fading in and out along its length */
      ctx.beginPath();
      trace(pts);
      const edge = ctx.createLinearGradient(0, 0, W, 0);
      const hi = light ? "255, 255, 255" : `${150 + near * 40}, ${205 + near * 20}, 245`;
      const aMax = light ? 0.3 + near * 0.3 : 0.1 + near * 0.26;
      edge.addColorStop(0, `rgba(${hi}, ${aMax * 0.35})`);
      edge.addColorStop(0.5, `rgba(${hi}, ${aMax})`);
      edge.addColorStop(1, `rgba(${hi}, ${aMax * 0.35})`);
      ctx.strokeStyle = edge;
      ctx.lineWidth = 0.8 + near * 1.1;
      ctx.stroke();

      /* moon / sun glitter: soft dashes whose brightness breathes slowly */
      const spread = 30 + near * 150;
      for (let k = 0; k < 9; k += 1) {
        const seed = i * 37 + k * 5.3;
        const gx = moonX + (hash(seed) - 0.5) * spread * 2;
        const gy = baseY + surface(gx, t, i) + 2 + near * 3;
        const breathe = 0.5 + 0.5 * Math.sin(t * (0.5 + hash(seed + 1) * 0.7) + hash(seed + 2) * 6.28);
        const fall = 1 - Math.abs(gx - moonX) / (spread + 1);
        const a = breathe * fall * (0.2 + near * 0.4);
        if (a < 0.03) continue;
        ctx.fillStyle = light ? `rgba(255, 255, 255, ${a})` : `rgba(255, 238, 190, ${a})`;
        ctx.fillRect(gx - (4 + near * 7), gy, 8 + near * 14, 1.2 + near * 0.7);
      }
    }
  };

  /* 30 frames a second is plenty for a slow swell and halves the work */
  let lastDraw = 0;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (now - lastDraw < 32) return;
    lastDraw = now;
    draw(now);
  };
  const start = () => {
    if (reduced || raf || document.hidden) return;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  const observer = new MutationObserver(() => {
    light = document.documentElement.dataset.theme === "light";
    if (reduced) draw(0);
  });

  resize();
  start();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  return () => {
    stop();
    observer.disconnect();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
  };
};

const Sea = () => {
  const ref = useRef(null);
  useEffect(() => (ref.current ? run(ref.current) : undefined), []);
  return <canvas className={styles.sea} ref={ref} />;
};

/** One Piece palette only. */
export const OceanWaves = () => (usePaletteIs("onepiece") ? <Sea /> : null);
