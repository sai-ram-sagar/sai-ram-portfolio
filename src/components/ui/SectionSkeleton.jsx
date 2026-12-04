import styles from "./SectionSkeleton.module.css";

const bars = (n, cls = "") =>
  Array.from({ length: n }, (_, i) => <span key={i} className={`skeleton ${styles.bar} ${cls}`} />);

/*
 * What a section looks like before its code has arrived: the same frame as <Section>
 * (eyebrow, heading, caption) with grey blocks where the content goes. It carries the
 * section's id, so a link to #projects still lands in the right place while it loads.
 * `kind` picks the shape of the content area.
 */
export const SectionSkeleton = ({ id, kind = "text" }) => (
  <section id={id} className={styles.section} aria-busy="true" aria-label={`Loading ${id}`}>
    <span className={styles.rule} aria-hidden="true" />
    <div className={styles.head} aria-hidden="true">
      <span className={`skeleton ${styles.eyebrow}`} />
      <span className={`skeleton ${styles.title}`} />
      <span className={`skeleton ${styles.title} ${styles.short}`} />
    </div>
    <div className={`${styles.body} ${styles[kind]}`} aria-hidden="true">
      {kind === "cards" && Array.from({ length: 3 }, (_, i) => <span key={i} className={`skeleton ${styles.card}`} />)}
      {kind === "list" && Array.from({ length: 3 }, (_, i) => <span key={i} className={`skeleton ${styles.row}`} />)}
      {kind === "chips" && Array.from({ length: 18 }, (_, i) => <span key={i} className={`skeleton ${styles.chip}`} />)}
      {kind === "text" && <div className={styles.lines}>{bars(5)}</div>}
      {kind === "form" && (
        <>
          <div className={styles.lines}>{bars(3)}</div>
          <span className={`skeleton ${styles.panel}`} />
        </>
      )}
    </div>
  </section>
);

export const FooterSkeleton = () => <div className={`skeleton ${styles.footer}`} aria-hidden="true" />;
