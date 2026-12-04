import { useEffect, useRef, useState } from "react";
import topUrl from "/assets/onepiece/luffy-hang-top.webp?url";
import rodUrl from "/assets/onepiece/luffy-hang-rod.webp?url";
import bodyUrl from "/assets/onepiece/luffy-hang-body.webp?url";
import { usePaletteIs } from "../../hooks/usePeekGaze";
import styles from "./LuffyDecor.module.css";

/* ---------- timing: the same visit as the Spider-Man and Batman themes ---------- */
const DROP_DELAY_MS = 5000;
const DROP_MS = 20000;
const CLIMB_AT = 0.9; // where the lowering animation starts its climb back up
const CLICK_ME_AT = DROP_DELAY_MS + DROP_MS * 0.4; // greeting for 5 s, then "Click me!"
const LEAVE_AT = DROP_DELAY_MS + DROP_MS * CLIMB_AT; // 15 s after he has arrived
const EXTRA_MS = 5000; // every click keeps him here 5 s longer
const WHEE_LEAD_MS = 1300; // he says "Whee!" this long before going
const FUN_LINES = ["Shishishi! Nice to meet you!", "Hire him, he's a great nakama!", "His projects are an adventure!"];

/* the lowering is three animations that must stay in step: he drops in, the arm lengthens, and
   the body follows the arm down. They share one timeline, so they are paused and moved together */
const LOWERING = ["drop", "stretch", "lower"];
const findAnims = (root, keys) =>
  root
    .getAnimations({ subtree: true })
    .filter((a) => [].concat(keys).some((key) => (a.animationName || "").includes(key)));

/* One visit: he lowers himself by stretching his arm, greets you, and can be clicked. */
const Hanging = () => {
  const root = useRef(null);
  const [say, setSay] = useState(null);
  const [touched, setTouched] = useState(false);
  const clicks = useRef(0);
  const funLine = useRef(0);
  const leaving = useRef(false);
  const mountedAt = useRef(0);
  const leaveAt = useRef(LEAVE_AT);
  const timers = useRef({});

  const speak = (text, ms = 3200) => {
    setSay({ text, id: Date.now() });
    clearTimeout(timers.current.hush);
    if (ms) timers.current.hush = setTimeout(() => setSay(null), ms);
  };

  /* he is made of rubber: the whole of him stretches long, snaps short, then settles */
  const boing = () =>
    root.current?.querySelector("[class*=rubber]")?.animate(
      [
        { transform: "scaleY(1)" },
        { transform: "scaleY(1.28)", offset: 0.22 },
        { transform: "scaleY(0.9)", offset: 0.48 },
        { transform: "scaleY(1.07)", offset: 0.72 },
        { transform: "scaleY(1)" },
      ],
      { duration: 900, easing: "ease-in-out" },
    );

  /* and the pendulum swing on top of the constant gentle sway */
  const swing = () =>
    root.current?.querySelector("[class*=swinger]")?.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(2.6deg)", offset: 0.3 },
        { transform: "rotate(-1.8deg)", offset: 0.62 },
        { transform: "rotate(0.8deg)", offset: 0.85 },
        { transform: "rotate(0deg)" },
      ],
      { duration: 3600, easing: "ease-in-out", composite: "add" },
    );

  const whee = () => {
    leaving.current = true;
    speak("Whee!");
  };

  const climb = () => {
    if (!root.current) return;
    findAnims(root.current, LOWERING).forEach((a) => {
      a.currentTime = DROP_DELAY_MS + DROP_MS * CLIMB_AT;
      a.play();
    });
  };

  const schedule = () => {
    clearTimeout(timers.current.whee);
    clearTimeout(timers.current.climb);
    const left = leaveAt.current - (performance.now() - mountedAt.current);
    timers.current.whee = setTimeout(whee, Math.max(0, left - WHEE_LEAD_MS));
    timers.current.climb = setTimeout(climb, Math.max(WHEE_LEAD_MS, left));
  };

  useEffect(() => {
    const t = timers.current;
    mountedAt.current = performance.now();
    schedule();
    t.clickMe = setTimeout(() => !clicks.current && speak("Click me!", 0), CLICK_ME_AT);
    return () => Object.values(t).forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* A click takes you to the projects if you are not there already; once you are, he says a friendly line. */
  const onPlay = () => {
    const el = root.current;
    if (!el || leaving.current) return;
    setTouched(true);
    clearTimeout(timers.current.clickMe);
    findAnims(el, LOWERING).forEach((a) => a.pause());
    findAnims(el, "bubble").forEach((a) => a.cancel());

    clicks.current += 1;

    const projects = document.getElementById("projects");
    const box = projects?.getBoundingClientRect();
    const inProjects =
      !!box && box.top < window.innerHeight * 0.6 && box.bottom > window.innerHeight * 0.4;

    if (projects && !inProjects) {
      speak("Let's go see his projects, it's an adventure!");
      swing();
      boing();
      setTimeout(() => {
        projects.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 600);
    } else {
      speak(FUN_LINES[funLine.current % FUN_LINES.length]);
      funLine.current += 1;
      swing();
      boing();
    }

    leaveAt.current += EXTRA_MS;
    schedule();
  };

  return (
    <div className={styles.root} ref={root} aria-hidden="true">
      <div className={styles.dangler}>
        <div className={styles.swinger}>
          <div className={styles.rubber}>
            <div className={`${styles.figure} ${touched ? "" : styles.beckon}`} onClick={onPlay}>
              <img className={styles.top} src={topUrl} alt="" draggable="false" />
              {/* a straight length of rubber: one row of the arm, scaled down its length, so it stays
                  straight at any stretch and only needs a transform to animate */}
              <img className={styles.arm} src={rodUrl} alt="" draggable="false" />
              <div className={styles.bodyWrap}>
                <span className={styles.glow} />
                <span className={styles.bubble}>{"Hi, I'm Sai Ram's guide!"}</span>
                {say && (
                  <span key={say.id} className={styles.say}>
                    {say.text}
                  </span>
                )}
                <img className={styles.body} src={bodyUrl} alt="" draggable="false" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * One Piece palette only: the straw-hat boy hangs from the top-right corner by one stretched
 * arm, lowering himself like rubber, greets you, can be clicked, and climbs back up - the same
 * visit as Spider-Man's and Batman's, with the same click cycle. Each time the palette is
 * chosen he makes a fresh visit.
 */
export const LuffyDecor = () => (usePaletteIs("onepiece") ? <Hanging /> : null);
