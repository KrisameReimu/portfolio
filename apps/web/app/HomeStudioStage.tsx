"use client";

import Link from "next/link";
import {useState} from "react";
import styles from "./home-editorial.module.scss";

export type StudioItem = {
  id: string;
  category: "writing" | "work" | "media";
  categoryLabel: string;
  meta: string;
  title: string;
  lang?: string;
  summary: string;
  href: string;
  cta: string;
  image?: string;
  imageMode?: "cover" | "contain";
  workflowSteps?: string[];
  external?: boolean;
};

type FilterKey = "all" | "writing" | "work" | "media";

const filters: ReadonlyArray<{key: FilterKey; label: string}> = [
  {key: "all", label: "All"},
  {key: "writing", label: "Writing"},
  {key: "work", label: "Work"},
  {key: "media", label: "Media"}
];

export default function HomeStudioStage({items}: {items: StudioItem[]}) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible =
    filter === "all" ? items : items.filter(item => item.category === filter);
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");

  const active =
    visible.find(item => item.id === selectedId) ?? visible[0] ?? items[0];

  if (!active) return null;

  return (
    <section
      id="studio-index"
      className={styles.studioStageSection}
      aria-labelledby="studio-index-title"
      data-reveal="section"
    >
      <div className={styles.studioStageInner}>
        <header className={styles.studioStageHeader}>
          <div>
            <p className={styles.eyebrow}>
              Selected works · {visible.length}{" "}
              {visible.length === 1 ? "item" : "items"}
            </p>
            <h2 id="studio-index-title">Studio index</h2>
          </div>
          <div
            className={styles.stageFilters}
            role="group"
            aria-label="Filter studio index"
          >
            {filters.map(({key, label}) => {
              const isSelected = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isSelected}
                  className={
                    isSelected ? styles.filterPillActive : styles.filterPill
                  }
                  onClick={() => {
                    setFilter(key);
                    const nextList =
                      key === "all"
                        ? items
                        : items.filter(item => item.category === key);
                    if (
                      nextList[0] &&
                      !nextList.some(i => i.id === selectedId)
                    ) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </header>

        <div className={styles.studioWorkbench}>
          <article className={styles.previewStage} aria-live="polite">
            <div key={active.id} data-switch className={styles.previewCard}>
              <div
                className={
                  active.imageMode === "contain"
                    ? styles.previewMediaContain
                    : styles.previewMedia
                }
              >
                {active.image ? (
                  <img
                    src={active.image}
                    alt={active.title}
                    loading="eager"
                    decoding="sync"
                    className={
                      active.imageMode === "contain"
                        ? styles.previewContain
                        : styles.previewCover
                    }
                  />
                ) : active.workflowSteps?.length ? (
                  <div className={styles.previewWorkflow} aria-hidden="true">
                    <span className={styles.previewWorkflowLabel}>
                      Student workflow
                    </span>
                    <ol>
                      {active.workflowSteps.map(step => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <div className={styles.previewMonogram} aria-hidden="true">
                    <span>{active.categoryLabel}</span>
                    <strong>{active.meta}</strong>
                  </div>
                )}
              </div>

              <div className={styles.previewBody}>
                <p className={styles.previewMeta}>
                  {active.categoryLabel} · {active.meta}
                </p>
                <h3 lang={active.lang}>{active.title}</h3>
                <p className={styles.previewSummary} lang={active.lang}>
                  {active.summary}
                </p>
                {active.external ? (
                  <a href={active.href} className={styles.previewCta}>
                    {active.cta} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <Link href={active.href} className={styles.previewCta}>
                    {active.cta} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          </article>

          <ul
            className={styles.studioLedger}
            aria-label="Selectable studio works"
          >
            {visible.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <li
                  key={item.id}
                  className={
                    isSelected ? styles.ledgerRowActive : styles.ledgerRow
                  }
                  onMouseEnter={() => setSelectedId(item.id)}
                >
                  <button
                    type="button"
                    className={styles.ledgerTrigger}
                    aria-pressed={isSelected}
                    onFocus={() => setSelectedId(item.id)}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <span className={styles.ledgerNum}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.ledgerText}>
                      <span className={styles.ledgerTitle} lang={item.lang}>
                        {item.title}
                      </span>
                      <span className={styles.ledgerMeta}>
                        {item.categoryLabel} · {item.meta}
                      </span>
                    </span>
                    <span className={styles.ledgerArrow} aria-hidden="true">
                      →
                    </span>
                  </button>
                  {item.external ? (
                    <a
                      className={styles.ledgerDirect}
                      href={item.href}
                      aria-label={item.cta + ": " + item.title}
                    >
                      Open ↗
                    </a>
                  ) : (
                    <Link
                      className={styles.ledgerDirect}
                      href={item.href}
                      aria-label={item.cta + ": " + item.title}
                    >
                      Open →
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
