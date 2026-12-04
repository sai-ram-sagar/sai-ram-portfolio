import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import styles from "./CaseStudyModal.module.css";

/**
 * A short case study for a piece of work: why it existed, what the job was, how data
 * moves through it, what came out. Every line comes from work.js (i.e. the resume);
 * nothing is filled in beyond that. Closes on Escape, backdrop click or the button.
 */
export const CaseStudyModal = ({ project, onClose }) => {
  const closeBtn = useRef(null);
  const { caseStudy: study } = project;

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previous?.focus?.();
    };
  }, [onClose]);

  /* portalled: cards are transformed, which would otherwise trap a fixed overlay */
  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={`${project.title} case study`} onClick={onClose}>
      <div className={styles.frame} onClick={(event) => event.stopPropagation()}>
        <div className={styles.bar}>
          <p className={styles.label}>Case study · {project.short}</p>
          <button ref={closeBtn} type="button" className={styles.close} onClick={onClose} aria-label="Close case study">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{project.title}</h3>

          <section className={styles.block}>
            <h4 className={styles.h}>The problem</h4>
            <p>{study.context}</p>
          </section>

          <section className={styles.block}>
            <h4 className={styles.h}>My part</h4>
            <p>{study.role}</p>
          </section>

          <section className={styles.block}>
            <h4 className={styles.h}>How it fits together</h4>
            <ol className={styles.flow}>
              {study.flow.map((node) => (
                <li key={node.label} className={styles.node}>
                  <strong>{node.label}</strong>
                  <span>{node.detail}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.block}>
            <h4 className={styles.h}>What I built</h4>
            <ul className={styles.list}>
              {project.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h4 className={styles.h}>Outcome</h4>
            <ul className={styles.results}>
              {study.results.map((r) => (
                <li key={r.label}>
                  <b>{r.value}</b>
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <ul className={styles.stack} aria-label="Technologies used">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  );
};
