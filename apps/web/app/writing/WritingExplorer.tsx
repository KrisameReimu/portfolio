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
  cover?: string;
};

export default function WritingExplorer({
  posts,
  years
}: {
  posts: WritingListItem[];
  years: string[];
}) {
  const [yearFilter, setYearFilter] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | undefined>(posts[0]?.slug);
  const filtered = yearFilter ? posts.filter(post => post.year === yearFilter) : posts;
  const activePost = filtered.find(post => post.slug === activeSlug) ?? filtered[0];
  const groupedYears = yearFilter ? [yearFilter] : years;

  return (
    <section id="archive" className={styles.archiveSection} aria-labelledby="archive-heading">
      <div className={styles.archiveTopBar}>
        <h2 id="archive-heading">By year</h2>
        <p className={styles.kicker} role="status">
          {yearFilter ? `${filtered.length} of ${posts.length} essays` : `${posts.length} essays`}
        </p>
      </div>
      <div className={styles.yearFilters} role="group" aria-labelledby="archive-heading">
        {years.map(year => (
          <button
            key={year}
            type="button"
            aria-pressed={yearFilter === year}
            onClick={() => {
              const next = yearFilter === year ? null : year;
              setYearFilter(next);
              setActiveSlug(posts.find(post => !next || post.year === next)?.slug);
            }}
          >
            {year} <span className={styles.yearCount}>{posts.filter(post => post.year === year).length}</span>
          </button>
        ))}
      </div>

      <div className={styles.archiveSplit}>
        <div className={styles.archiveColumn} key={yearFilter ?? "timeline"} data-switch>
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
                          {post.readingTime && <span className={styles.minutes}>{post.readingTime} min</span>}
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
              <p className={styles.kicker}>Preview · {activePost.formattedDate}</p>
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
