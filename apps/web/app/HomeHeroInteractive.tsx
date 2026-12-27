"use client";

import Image from "next/image";
import Link from "next/link";
import {useRef, useState} from "react";
import styles from "./home-editorial.module.scss";

type Discipline = {
  id: string;
  label: string;
  note: string;
  href: string;
  cta: string;
};

const disciplines: readonly Discipline[] = [
  {
    id: "technology",
    label: "Technology",
    note: "Full-stack AI systems and API-driven student workflows.",
    href: "/projects",
    cta: "Explore Work →"
  },
  {
    id: "learning",
    label: "Learning",
    note: "Formative SQL & NoSQL feedback loops built at PolyU.",
    href: "/projects/polyu-genai-sql-learning-platform",
    cta: "Read case study →"
  },
  {
    id: "literature",
    label: "Literature",
    note: "Long-form essays on books, memory, and everyday life.",
    href: "/writing",
    cta: "Browse Writing →"
  },
  {
    id: "visual",
    label: "Visual storytelling",
    note: "Documentary cuts, visual narratives, and photography.",
    href: "/multimedia",
    cta: "Open Multimedia →"
  }
];

type Props = {
  intro: string;
  leadEssayHref: string;
  leadEssayLabel: string;
  leadEssayTitle?: string;
  portraitPath: string;
};

export default function HomeHeroInteractive({
  intro,
  leadEssayHref,
  leadEssayLabel,
  leadEssayTitle,
  portraitPath
}: Props) {
  const [activeId, setActiveId] = useState<string>("literature");
  const frameRef = useRef<HTMLDivElement>(null);
  const active = disciplines.find(d => d.id === activeId) ?? disciplines[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 7;
    const rx = (0.5 - py) * 7;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--gx", "50%");
    el.style.setProperty("--gy", "30%");
  };

  return (
    <section className={styles.masthead} aria-labelledby="home-title">
      <div className={styles.hero}>
        <div className={styles.identity}>
          <p className={styles.studioTag}>Echo Chen · Hong Kong</p>
          <h1 id="home-title">Writer &amp; Creative Technologist</h1>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.heroActions}>
            <div className={styles.leadFeature}>
              {leadEssayTitle && (
                <span className={styles.featureLabel}>Featured essay</span>
              )}
              <Link className={styles.actionPrimary} href={leadEssayHref}>
                {leadEssayLabel}{" "}
                {leadEssayTitle && (
                  <span lang="zh-Hans">《{leadEssayTitle}》</span>
                )}{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <Link className={styles.actionSecondary} href="#studio-index">
              Explore studio index ↓
            </Link>
          </div>
          <p className={styles.location}>
            <Link href="/about">About Echo →</Link>
          </p>
        </div>

        <figure
          className={styles.portrait}
          data-reveal="hero-art"
          data-hero-motion="portrait"
        >
          <div
            ref={frameRef}
            className={styles.portraitTilt}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <Image
              src={portraitPath}
              width={451}
              height={657}
              alt="Illustrated portrait of Echo Chen wearing black-rimmed glasses"
              fetchPriority="high"
              loading="eager"
              unoptimized
            />
            <span className={styles.portraitSheen} aria-hidden="true" />
          </div>

          <figcaption className={styles.portraitCredit}>
            Illustrated portrait
          </figcaption>
        </figure>
      </div>
      <div className={styles.disciplineRail}>
        <div
          className={styles.disciplineList}
          role="group"
          aria-label="Areas of practice"
        >
          {disciplines.map(item => {
            const isActive = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                className={
                  isActive ? styles.disciplineBtnActive : styles.disciplineBtn
                }
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
              >
                {item.label} <span aria-hidden="true">/</span>
              </button>
            );
          })}
        </div>
        <div
          key={active.id}
          data-switch
          className={styles.disciplineNote}
          aria-live="polite"
        >
          <p>{active.note}</p>
          <Link href={active.href}>{active.cta}</Link>
        </div>
      </div>
    </section>
  );
}
