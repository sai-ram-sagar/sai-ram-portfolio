import { useRef } from "react";
import peekUrl from "/assets/onepiece/luffy-peek.webp?url";
import irisUrl from "/assets/onepiece/luffy-iris.webp?url";
import socketUrl from "/assets/onepiece/luffy-socket.png?url";
import { usePaletteIs, usePeekGaze } from "../../hooks/usePeekGaze";
import styles from "./StrawPeek.module.css";

/* the artwork is 380 x 431 */
const ART_W = 380;
const ART_H = 431;

/**
 * The straw-hat boy peeking up over the bottom edge, for the One Piece palette. Only the
 * head turns toward the cursor, with the dark irises sliding inside the white of each eye;
 * the body stays put. The picture is split at the neck: the lower part never moves.
 */
const Peek = () => {
  const rootRef = useRef(null);
  const { shown, side, bind } = usePeekGaze(rootRef, { eyeY: 0.45, startSide: "left" });

  return (
    <div className={styles.root} ref={rootRef} data-shown={shown} data-side={side} aria-hidden="true" {...bind}>
      <img className={styles.body} src={peekUrl} alt="" width={ART_W} height={ART_H} draggable="false" />
      <div className={styles.head}>
        <img className={styles.headImg} src={peekUrl} alt="" width={ART_W} height={ART_H} draggable="false" />
        <span className={styles.socket} style={{ WebkitMaskImage: `url(${socketUrl})`, maskImage: `url(${socketUrl})` }}>
          <img className={styles.iris} src={irisUrl} alt="" draggable="false" />
        </span>
      </div>
    </div>
  );
};

/** One Piece palette only. */
export const StrawPeek = () => (usePaletteIs("onepiece") ? <Peek /> : null);
