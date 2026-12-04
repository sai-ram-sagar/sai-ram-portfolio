import { FileText, Image, Layers, User } from "lucide-react";
import styles from "./Placeholder.module.css";

const GLYPHS = { portrait: User, project: Image, document: FileText, icon: Layers };

/**
 * A stand-in for a picture that is missing or failed to load: a quiet hatched
 * panel with a generic glyph, tinted by the current palette. It fills its
 * (positioned) parent, so it takes the place of an <img> without moving anything.
 */
export const Placeholder = ({ kind = "project", label = "Image unavailable", round = false }) => {
  const Glyph = GLYPHS[kind] ?? Image;
  return (
    <span className={`${styles.ph} ${round ? styles.round : ""}`} data-kind={kind} role="img" aria-label={label}>
      <Glyph className={styles.glyph} strokeWidth={1.4} aria-hidden="true" />
    </span>
  );
};
