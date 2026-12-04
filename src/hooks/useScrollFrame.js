import { useEffect } from "react";

/*
 * One shared scroll/resize listener for the One Piece effects. Each subscriber is called at
 * most once per animation frame with (scrollY, viewportHeight), so a dozen parallax layers
 * still cost one listener and one frame callback between them.
 */
const subscribers = new Set();
let frame = 0;
let bound = false;

const run = () => {
  frame = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  subscribers.forEach((cb) => cb(y, vh));
};

const queue = () => {
  if (!frame) frame = requestAnimationFrame(run);
};

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useScrollFrame = (callback) => {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    subscribers.add(callback);
    if (!bound) {
      bound = true;
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue, { passive: true });
    }
    queue();
    return () => {
      subscribers.delete(callback);
      if (!subscribers.size && bound) {
        bound = false;
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
  }, [callback]);
};
