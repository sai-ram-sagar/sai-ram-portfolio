import { useCallback, useEffect } from "react";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import { useScrollFrame } from "../../hooks/useScrollFrame";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/*
 * Scroll parallax for the page content, One Piece palette only. Elements opt in with
 * data-px: "title" headings trail a little behind the content they introduce, and the
 * project ring rises into place as it comes into view. Motion goes through the individual
 * `translate` / `scale` properties, so it composes with the reveal animations (which use
 * `transform`) instead of fighting them. Leaving the palette puts everything back.
 */
const Fx = () => {
  const frame = useCallback((_y, vh) => {
    document.querySelectorAll("[data-px]").forEach((el) => {
      const rect = el.getBoundingClientRect();
      const applied = Number(el.dataset.pxApplied || 0);
      const natural = rect.top - applied; // where it would sit with no parallax
      if (el.dataset.px === "title") {
        const centre = natural + rect.height / 2 - vh / 2;
        const shift = clamp(-centre * 0.04, -20, 20);
        el.dataset.pxApplied = String(shift);
        el.style.translate = `0 ${shift.toFixed(1)}px`;
      } else if (el.dataset.px === "stage") {
        const t = clamp((vh * 0.95 - natural) / (vh * 0.55), 0, 1);
        const eased = 1 - (1 - t) ** 3;
        const lift = (1 - eased) * 24;
        el.dataset.pxApplied = String(lift);
        el.style.translate = `0 ${lift.toFixed(1)}px`;
        el.style.scale = (0.97 + 0.03 * eased).toFixed(3);
        el.style.opacity = (0.7 + 0.3 * eased).toFixed(2);
      }
    });
  }, []);

  useScrollFrame(frame);

  useEffect(
    () => () => {
      document.querySelectorAll("[data-px]").forEach((el) => {
        el.style.translate = "";
        el.style.scale = "";
        el.style.opacity = "";
        delete el.dataset.pxApplied;
      });
    },
    [],
  );

  return null;
};

export const OnePieceFx = () => (usePaletteIs("onepiece") ? <Fx /> : null);
