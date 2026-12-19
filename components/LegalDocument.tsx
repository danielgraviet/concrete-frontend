import type { ReactNode } from "react";
import styles from "./LegalDocument.module.css";

export function LegalDocument({
  kicker,
  title,
  updated,
  lede,
  sections,
}: {
  kicker: string;
  title: string;
  updated: string;
  lede: ReactNode;
  sections: { title: string; body: ReactNode }[];
}) {
  return (
    <>
      <section className={styles.hero}>
        <div className="wrap grid">
          <p className={`label ${styles.kicker}`}>{kicker}</p>
          <h1 className={`display ${styles.title}`}>
            {title}
            <span className={styles.dot}>.</span>
          </h1>
          <div className={styles.lede}>{lede}</div>
          <p className={`label ${styles.updated}`}>Updated {updated}</p>
        </div>
      </section>

      <section className={styles.sections}>
        <div className="wrap">
          {sections.map((section, index) => (
            <article key={section.title} className={`grid ${styles.section}`}>
              <p className={`index ${styles.index}`}>{String(index + 1).padStart(2, "0")}</p>
              <div className={styles.copy}>
                <h2 className="h3">{section.title}</h2>
                {section.body}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
