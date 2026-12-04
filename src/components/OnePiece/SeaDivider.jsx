import { useCallback, useRef } from "react";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import { useScrollFrame } from "../../hooks/useScrollFrame";
import sunny from "/assets/onepiece/scene/sunny.webp?url";
import wavesUrl from "/assets/onepiece/scene/waves.webp?url";
import wavesDark from "/assets/onepiece/scene/waves-dark.webp?url";
import styles from "./SeaDivider.module.css";

/* a distant island: a low mound with a palm, drawn as a silhouette in the current colour */
const Island = () => (
  <svg viewBox="0 0 130 56" aria-hidden="true">
    <path d="M0 56 C10 38 30 30 52 34 C64 14 86 14 96 32 C110 28 124 38 130 56 Z" fill="currentColor" />
    <path d="M70 34 C68 22 72 12 80 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M80 4 C70 0 62 6 58 12 M80 4 C90 0 98 6 100 14 M80 4 C78 -2 84 -6 92 -4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const ISLANDS = [
  { left: "9%", w: 7.5, depth: 0.1, o: 0.55 },
  { left: "41%", w: 4.5, depth: 0.05, o: 0.35 },
  { left: "74%", w: 6, depth: 0.14, o: 0.5 },
];

const Strip = () => {
  const root = useRef(null);
  const ship = useRef(null);
  const islands = useRef([]);

  /* o runs from about +0.6 (strip entering from below) to -0.6 (leaving above): the ship sails
     left, the way it faces, as you scroll down; the islands slide the same way, far ones slower */
  const frame = useCallback((_y, vh) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const o = (r.top + r.height / 2 - vh / 2) / vh;
    const w = r.width;
    if (ship.current) ship.current.style.translate = `${(o * w * 0.85).toFixed(1)}px 0`;
    islands.current.forEach((n, i) => {
      if (n) n.style.translate = `${(o * w * ISLANDS[i].depth).toFixed(1)}px 0`;
    });
  }, []);
  useScrollFrame(frame);

  return (
    <div className={styles.strip} ref={root} aria-hidden="true">
      {ISLANDS.map((d, i) => (
        <span
          key={i}
          className={styles.island}
          ref={(n) => (islands.current[i] = n)}
          style={{ left: d.left, width: `${d.w}rem`, opacity: d.o }}
        >
          <Island />
        </span>
      ))}
      <span className={styles.shipPos} ref={ship}>
        <span className={styles.bob}>
          <img src={sunny} alt="" className={styles.ship} draggable="false" />
        </span>
      </span>
      <div className={styles.sea}>
        <div className={styles.track}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`${styles.tile} ${i % 2 ? styles.flip : ""}`}>
              <img className={styles.day} src={wavesUrl} alt="" />
              <img className={styles.night} src={wavesDark} alt="" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/** One Piece palette only: a band of sea between sections with the Sunny sailing across it. */
export const SeaDivider = () => (usePaletteIs("onepiece") ? <Strip /> : null);
