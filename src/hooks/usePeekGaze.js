import { useCallback, useEffect, useRef, useState } from "react";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Drives a peeking mascot: writes the cursor direction to the element as
 * `--dx` / `--dy` (each -1..1) and `data-near`, and reports when it has
 * "risen" into view. With nothing to follow (touch, or a still mouse) it
 * glances about on its own. `eyeY` is where the eyes sit as a share of the
 * element's height.
 *
 * It also plays tag: touching the mascot (hovering it with a mouse, tapping it on
 * a phone) makes it duck out of sight and pop up again in the opposite bottom
 * corner, and again the other way the next time. `mirror` flips the direction of
 * `--dx` on the left side, for artwork that is itself flipped there.
 *
 * Returns `{ shown, side, bind }`: spread `bind` on the root element and put
 * `data-side={side}` on it so the stylesheet can place it.
 */
export const usePeekGaze = (rootRef, { eyeY = 0.5, delay = 1200, mirror = false, startSide = "right" } = {}) => {
  const [shown, setShown] = useState(false);
  const [side, setSide] = useState(startSide);
  const sideRef = useRef(startSide);
  const busy = useRef(false);
  const timers = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setShown(true), 800);
      timers.current.push(t);
      return () => timers.current.forEach(clearTimeout);
    }

    let frame = 0;
    let last = performance.now();
    let wander = 0;

    const look = (dx, dy, near) => {
      const sign = mirror && sideRef.current === "left" ? -1 : 1;
      root.style.setProperty("--dx", (dx * sign).toFixed(3));
      root.style.setProperty("--dy", dy.toFixed(3));
      root.dataset.near = near ? "true" : "false";
    };

    const onMove = (event) => {
      last = performance.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect();
        const vx = event.clientX - (rect.left + rect.width / 2);
        const vy = event.clientY - (rect.top + rect.height * eyeY);
        look(clamp(vx / 320, -1, 1), clamp(vy / 260, -1, 1), Math.hypot(vx, vy) < 170);
      });
    };

    const idle = () => {
      if (performance.now() - last > 4000) look(rand(-1, 1), rand(-0.6, 0.8), false);
      wander = window.setTimeout(idle, rand(1600, 3200));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    wander = window.setTimeout(idle, 3000);
    timers.current.push(window.setTimeout(() => setShown(true), delay));

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      clearTimeout(wander);
      timers.current.forEach(clearTimeout);
    };
  }, [rootRef, eyeY, delay, mirror]);

  /* duck out, change corner while out of sight, and pop up on the other side */
  const hop = useCallback(() => {
    const root = rootRef.current;
    if (!root || busy.current || !root.dataset.shown || root.dataset.shown !== "true") return;
    busy.current = true;
    setShown(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const later = (fn, ms) => timers.current.push(window.setTimeout(fn, ms));
    later(() => {
      /* moved while hidden, with transitions off so nothing slides across the screen */
      root.dataset.instant = "true";
      const next = sideRef.current === "right" ? "left" : "right";
      sideRef.current = next;
      setSide(next);
      later(() => {
        delete root.dataset.instant;
        setShown(true);
        later(() => {
          busy.current = false;
        }, 700);
      }, 90);
    }, reduced ? 0 : 560);
  }, [rootRef]);

  const bind = {
    onPointerEnter: (event) => {
      if (event.pointerType === "mouse") hop();
    },
    onPointerDown: (event) => {
      if (event.pointerType !== "mouse") hop();
    },
  };

  return { shown, side, bind };
};

/** True while `<html data-palette>` equals `palette`. */
export const usePaletteIs = (palette) => {
  const [active, setActive] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.palette === palette,
  );

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setActive(root.dataset.palette === palette);
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-palette"] });
    return () => observer.disconnect();
  }, [palette]);

  return active;
};
