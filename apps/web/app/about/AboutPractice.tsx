"use client";

import Link from "next/link";
import {useState} from "react";
import styles from "./editorial.module.scss";

type Pillar = {
  title: string;
  body: string;
  href: string;
  cta: string;
  matchedTools: string[];
};

export default function AboutPractice({
  pillars,
  tools
}: {
  pillars: Pillar[];
  tools: readonly string[];
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const active = pillars[activeIdx] ?? pillars[0];

  return (
    <>
      <section className={styles.section} data-reveal="section" aria-label="Three core areas">
        <div className={styles.pillarGrid}>
          {pillars.map((signal, index) => {
            const isSelected = index === activeIdx;
            return (
              <article
                key={signal.title}
                className={isSelected ? styles.pillarCardActive : styles.pillarCard}
                onMouseEnter={() => setActiveIdx(index)}
                onClick={() => setActiveIdx(index)}
              >
                <p className={styles.pillarIndex}>0{index + 1}</p>
                <h2 className={styles.aboutCardTitle}>{signal.title}</h2>
                <p className={styles.aboutLead}>{signal.body}</p>
                <Link
                  href={signal.href}
                  className={styles.pillarLink}
                  onFocus={() => setActiveIdx(index)}
                >
                  {signal.cta}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.section} data-reveal="section" aria-label="Tools and setup">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.kicker}>Tools · {active?.title}</p>
            <h2 className={styles.sectionTitle}>Tools &amp; setup</h2>
          </div>
        </div>
        <div className={styles.archiveGrid}>
          {tools.map(tool => {
            const highlighted = active?.matchedTools.includes(tool);
            return (
              <span
                key={tool}
                className={
                  highlighted ? styles.archiveCardActive : styles.archiveCard
                }
              >
                {tool}
              </span>
            );
          })}
        </div>
      </section>
    </>
  );
}
