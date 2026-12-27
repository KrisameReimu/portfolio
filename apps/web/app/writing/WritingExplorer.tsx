"use client";

import Link from "next/link";
import {useState} from "react";
import styles from "./writing.module.scss";

export type WritingListItem = {
  slug: string;
  title: string;
  date: string;
  formattedDate: string;
  year: string;
  summary: string;
  language: string;
  readingTime?: number;
  tags: string[];
  cover?: string;
};

export default function WritingExplorer({
  posts,
  years
}: {
  posts: WritingListItem[];
  years: string[];
}) {
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const filtered =
    selectedYear === "all"
      ? posts
      : posts.filter(post => post.year === selectedYear);
  const [activeSlug, setActiveSlug] = useState<string>(posts[0]?.slug ?? "");

  const activePost =
    filtered.find(post => post.slug === activeSlug) ?? filtered[0] ?? posts[0];

  const groupedYears =
    selectedYear === "all" ? years : years.filter(y => y === selectedYear);

  return (
    <section className={styles.archiveSection} data-reveal="section" aria-labelledby="archive-heading">
      <div className={styles.archiveTopBar}>
        <div>
          <p className={styles.kicker}>
            {selectedYear === "all"
              ? `Archive · All ${posts.length} essays`
              : `Showing ${filtered.length} of ${posts.length} essays · ${selectedYear}`}
          </p>
          <h2 id="archive-heading">By year</h2>
        </div>
        <div className={styles.archiveControls}>
          <div className={styles.yearFilters} role="tablist" aria-label="Filter essays by year">
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === "all"}
              className={
                selectedYear === "all" ? styles.yearPillActive : styles.yearPill
              }
              onClick={() => {
                setSelectedYear("all");
                if (posts[0]) setActiveSlug(posts[0].slug);
              }}
            >
              All ({posts.length})
            </button>
            {years.map(year => (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={selectedYear === year}
                className={
                  selectedYear === year ? styles.yearPillActive : styles.yearPill
                }
                onClick={() => {
                  setSelectedYear(year);
                  const first = posts.find(p => p.year === year);
                  if (first) setActiveSlug(first.slug);
                }}
              >
                {year}
              </button>
            ))}
          </div>
          <a className={styles.read} href="/feed.xml">
            RSS feed
          </a>
        </div>
      </div>

      <div className={styles.archiveSplit}>
        <div className={styles.archiveColumn}>
          {groupedYears.map(year => (
            <section
              key={year}
              className={styles.year}
              aria-labelledby={`year-${year}`}
            >
              <h3 id={`year-${year}`}>{year}</h3>
              <ul className={styles.entries}>
                {filtered
                  .filter(post => post.year === year)
                  .map(post => {
                    const isActive = post.slug === activePost?.slug;
                    return (
                      <li
                        key={post.slug}
                        className={isActive ? styles.entryActive : styles.entryRow}
                        onMouseEnter={() => setActiveSlug(post.slug)}
                      >
                        <time dateTime={post.date}>{post.formattedDate}</time>
                        <div className={styles.entryBody}>
                          <Link
                            href={`/writing/${post.slug}`}
                            lang={post.language}
                            onFocus={() => setActiveSlug(post.slug)}
                          >
                            {post.title}
                          </Link>
                          <p className={styles.mobileExcerpt} lang={post.language}>
                            {post.summary}
                          </p>
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
        </div>

        {activePost ? (
          <aside className={styles.readingRail} aria-label="Essay preview" aria-live="polite">
            <div key={activePost.slug} className={styles.readingNote}>
              <p className={styles.kicker}>Reading note · {activePost.formattedDate}</p>
              {activePost.cover ? (
                <img
                  src={activePost.cover}
                  alt=""
                  className={styles.noteCover}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
              <h3 lang={activePost.language}>{activePost.title}</h3>
              <p className={styles.noteSummary} lang={activePost.language}>
                {activePost.summary}
              </p>
              <div className={styles.noteMeta}>
                {activePost.readingTime ? (
                  <span>{activePost.readingTime} min read</span>
                ) : null}
                {activePost.tags.slice(0, 2).map(tag => (
                  <span key={tag} lang={activePost.language}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link className={styles.read} href={`/writing/${activePost.slug}`}>
                Read essay →
              </Link>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
