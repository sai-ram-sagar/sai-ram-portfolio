import { useEffect, useRef, useState } from "react";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import sunny from "/assets/onepiece/scene/sunny.webp?url";
import wavesUrl from "/assets/onepiece/scene/waves.webp?url";
import wavesDark from "/assets/onepiece/scene/waves-dark.webp?url";
import cloud1 from "/assets/onepiece/scene/cloud1.webp?url";
import cloud2 from "/assets/onepiece/scene/cloud2.webp?url";
import cloud5 from "/assets/onepiece/scene/cloud5.webp?url";
import luffy from "/assets/onepiece/scene/luffy-stand.webp?url";
import zoro from "/assets/onepiece/scene/zoro.webp?url";
import sanji from "/assets/onepiece/scene/sanji.webp?url";
import luffySit from "/assets/onepiece/scene/luffy-sit.webp?url";
import styles from "./SeaScene.module.css";

/* top (% of the scene), width (rem), seconds to cross. Each one starts partway along its
   path (negative delay, spread evenly), so the sky is full from the first frame and a
   cloud that leaves on one side is replaced by the next as it enters on the other. */
const CLOUD_ROWS = [
  { src: cloud2, top: 6, w: 15, t: 70 },
  { src: cloud1, top: 24, w: 8, t: 95 },
  { src: cloud5, top: 12, w: 17, t: 80 },
  { src: cloud1, top: 36, w: 7, t: 110 },
  { src: cloud2, top: 30, w: 11, t: 85 },
  { src: cloud5, top: 2, w: 12, t: 105 },
];
const CLOUDS = CLOUD_ROWS.map((c, i) => ({ ...c, d: -(c.t * i) / CLOUD_ROWS.length }));

/* who pops up on deck, and what they say */
const CREW = [
  { src: luffy, name: "Luffy", line: "I'm gonna be King of the Pirates!" },
  { src: zoro, name: "Zoro", line: "Don't get lost on the way to my portfolio." },
  { src: sanji, name: "Sanji", line: "Dinner is served. Projects are below!" },
  { src: luffySit, name: "Luffy", line: "Shishishi! Set sail with me!" },
];

const Scene = () => {
  const sceneRef = useRef(null);
  const hideTimer = useRef(0);
  const [crew, setCrew] = useState(null);
  const [splash, setSplash] = useState(0);

  /* the sea answers the cursor (parallax), the scroll (the ship comes
     forward) - all through custom properties, written once a frame */
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      frame = 0;
      const r = scene.getBoundingClientRect();
      scene.style.setProperty("--mx", mx.toFixed(3));
      scene.style.setProperty("--my", my.toFixed(3));
      const sp = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
      scene.style.setProperty("--sp", sp.toFixed(3));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      queue();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    queue();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const greet = () => {
    setCrew((cur) => {
      const i = cur ? (cur.i + 1) % CREW.length : 0;
      return { ...CREW[i], i, key: Date.now() };
    });
    setSplash((n) => n + 1);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setCrew(null), 3600);
  };

  return (
    <div className={styles.scene} ref={sceneRef} aria-hidden="true">
      <div className={styles.skyLayer}>
        {CLOUDS.map((c, i) => (
          <img
            key={i}
            className={styles.cloud}
            src={c.src}
            alt=""
            style={{ top: `${c.top}%`, width: `${c.w}rem`, animationDuration: `${c.t}s`, animationDelay: `${c.d}s` }}
          />
        ))}
      </div>

      <span className={styles.scrim} />

      <div className={styles.shipLayer}>
        <div className={styles.sail}>
          <button type="button" className={styles.ship} onClick={greet} onPointerEnter={(e) => e.pointerType === "mouse" && !crew && greet()} tabIndex={-1}>
            <span className={styles.bob}>
              {crew && (
                <span className={styles.crew} key={crew.key}>
                  <img src={crew.src} alt="" className={styles.crewImg} />
                  <span className={styles.bubble}>{crew.line}</span>
                </span>
              )}
              <img className={styles.shipImg} src={sunny} alt="" draggable="false" />
            </span>
          </button>
          {splash > 0 && <span className={styles.splash} key={splash} />}
        </div>
      </div>

      <div className={`${styles.sea} ${styles.seaBack}`}>
        <div className={styles.track}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`${styles.tile} ${i % 2 === 1 ? styles.flip : ""}`}>
              <img className={styles.dayImg} src={wavesUrl} alt="" />
              <img className={styles.nightImg} src={wavesDark} alt="" />
            </span>
          ))}
        </div>
      </div>
      <div className={`${styles.sea} ${styles.seaFront}`}>
        <div className={styles.track}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`${styles.tile} ${i % 2 === 0 ? styles.flip : ""}`}>
              <img className={styles.dayImg} src={wavesUrl} alt="" />
              <img className={styles.nightImg} src={wavesDark} alt="" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SeaScene = () => (usePaletteIs("onepiece") ? <Scene /> : null);
