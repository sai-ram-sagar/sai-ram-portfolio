import { useCallback, useRef } from "react";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import { useScrollFrame } from "../../hooks/useScrollFrame";
import styles from "./DawnSky.module.css";

const ROUTE =
  "M40 40 C200 80 360 120 300 220 S60 330 120 430 S340 520 280 640 S70 760 150 870 S330 980 250 1090 L300 1160";
const MAP_H = 1200;
const MAP_SCREENS = 3;

/*
 * The One Piece page's far backdrop, driven by how far down the page you are (0..1):
 *  - the sky warms from night towards dawn (a tint that fades in from the horizon),
 *  - a sun climbs up from below the sea,
 *  - a faint treasure map scrolls by at a fraction of the page's speed, its dotted route
 *    ending in an X near the footer, with the ship following the route as you read.
 * Every moving part is a transform or opacity on its own layer.
 */
const Sky = () => {
  const dawn = useRef(null);
  const sun = useRef(null);
  const map = useRef(null);
  const route = useRef(null);
  const marker = useRef(null);
  const boat = useRef(null);
  const lastX = useRef(0);
  const length = useRef(0);

  const frame = useCallback((y, vh) => {
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    const vw = window.innerWidth;
    if (dawn.current) dawn.current.style.opacity = (Math.min(1, p * 1.25) ** 1.4).toFixed(3);
    if (sun.current) {
      sun.current.style.translate = `0 ${(60 - p * 100).toFixed(1)}vh`;
      sun.current.style.opacity = (0.05 + 0.22 * Math.sin(Math.min(1, p * 1.1) * Math.PI * 0.8)).toFixed(3);
    }
    if (map.current) map.current.style.translate = `0 ${(-p * (MAP_SCREENS - 1) * vh).toFixed(1)}px`;
    if (route.current && marker.current) {
      if (!length.current) length.current = route.current.getTotalLength();
      const pt = route.current.getPointAtLength(length.current * p);
      const mx = (pt.x / 400) * vw;
      const my = (pt.y / MAP_H) * MAP_SCREENS * vh - p * (MAP_SCREENS - 1) * vh;
      marker.current.style.translate = `${(mx - 22).toFixed(1)}px ${(my - 22).toFixed(1)}px`;
      /* face the way the route is heading */
      const dx = mx - lastX.current;
      if (boat.current && Math.abs(dx) > 0.4) boat.current.style.scale = dx > 0 ? "1 1" : "-1 1";
      lastX.current = mx;
    }
  }, []);
  useScrollFrame(frame);

  return (
    <>
      <div className={styles.dawn} ref={dawn} />
      <div className={styles.sun} ref={sun} />
      <div className={styles.map} ref={map}>
        <svg viewBox={`0 0 400 ${MAP_H}`} preserveAspectRatio="none">
          {/* coastlines and islands */}
          <g className={styles.land}>
            <path d="M-10 160 C40 150 70 190 60 240 C50 280 10 270 -10 300" />
            <path d="M330 420 C380 410 410 450 400 500 C390 540 350 530 330 560" />
            <path d="M150 560 C190 540 230 560 220 600 C210 630 170 620 150 600 Z" />
            <path d="M-10 700 C30 690 60 730 50 780 C40 820 0 810 -10 840" />
            <path d="M300 830 C350 820 380 860 360 900 C340 930 310 920 300 890 Z" />
            <path d="M180 980 C210 970 240 990 230 1020 C220 1040 190 1030 180 1010 Z" />
          </g>
          {/* compass rose */}
          <g className={styles.compass} transform="translate(330 130)">
            <circle r="26" />
            <path d="M0 -38 L6 -6 L38 0 L6 6 L0 38 L-6 6 L-38 0 L-6 -6 Z" />
          </g>
          <path ref={route} className={styles.route} d={ROUTE} />
          {/* X marks the spot */}
          <g className={styles.x} transform="translate(300 1160)">
            <path d="M-14 -14 L14 14 M14 -14 L-14 14" />
          </g>
        </svg>
      </div>
      <div className={styles.marker} ref={marker}>
        <svg className={styles.boat} ref={boat} viewBox="0 0 120 100" aria-hidden="true">
          {/* a small three-masted ship, drawn as a soft ink silhouette */}
          <path className={styles.wake} d="M4 90 C30 84 90 84 116 90 C90 96 30 96 4 90 Z" />
          <path d="M14 70 L106 70 L96 88 C70 93 46 93 24 88 Z" />
          <path d="M60 14 V70 M34 28 V70 M86 28 V70 M60 70 L112 56" className={styles.mast} />
          <path d="M60 16 C78 28 78 52 60 64 Z" />
          <path d="M60 16 C44 28 44 52 60 64 Z" opacity=".8" />
          <path d="M34 30 C46 38 46 54 34 62 Z" />
          <path d="M86 30 C98 38 98 54 86 62 Z" />
          <path d="M112 56 L98 70 L108 70 Z" opacity=".8" />
        </svg>
      </div>
    </>
  );
};

/** One Piece palette only. */
export const DawnSky = () => (usePaletteIs("onepiece") ? <Sky /> : null);
