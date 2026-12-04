import { ArrowUp } from "lucide-react";
import { profile, socials } from "../../data/profile";
import { quality } from "../../data/quality";
import styles from "./Footer.module.css";

export const Footer = () => (
  <footer className={styles.footer}>
    <section className={styles.quality} aria-label="Site quality">
      <p className={styles.qTitle}>Under the hood</p>
      <div className={styles.qRuns}>
        {quality.runs.map((run) => (
          <div key={run.device} className={styles.qRun}>
            <p className={styles.qDevice}>{run.device}</p>
            <ul className={styles.qScores}>
              {run.scores.map((score, i) => (
                <li key={quality.labels[i]}>
                  <b>{score}</b>
                  <span>{quality.labels[i]}</span>
                </li>
              ))}
            </ul>
            <p className={styles.qMeta}>
              LCP {run.lcp} · TBT {run.tbt} · CLS {run.cls}
            </p>
          </div>
        ))}
      </div>
      <ul className={styles.qFacts}>
        {quality.facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <p className={styles.qNote}>{quality.measured}</p>
    </section>
    <div className={styles.inner}>
      <p className={styles.identity}>
        <span className={styles.name}>{profile.fullName}</span>
        <span className={styles.role}>
          {profile.role} · {profile.location}
        </span>
      </p>

      <ul className={styles.links}>
        {socials.map((social) => (
          <li key={social.id}>
            <a href={social.href} target="_blank" rel="noopener noreferrer">
              {social.label}
            </a>
          </li>
        ))}
      </ul>

      <a className={styles.top} href="#top">
        Back to top
        <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  </footer>
);
