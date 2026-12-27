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
};

export default function WritingExplorer({
  posts,
  years
}: {
  posts: WritingListItem[];
  years: string[];
}) {
  const [yearFilter, setYearFilter] = useState<string | null>(null);
  const filtered = yearFilter
    ? posts.filter(post => post.year === yearFilter)
    : posts;
  const groupedYears = yearFilter ? [yearFilter] : years;

  return (
    <section
      id="archive"
      className={styles.archiveSection}
      aria-labelledby="archive-heading"
    >
      <div className={styles.archiveTopBar}>
        <h2 id="archive-heading">By year</h2>
        <p className={styles.kicker} role="status">
          {yearFilter
            ? `${filtered.length} of ${posts.length} essays`
            : `${posts.length} essays`}
        </p>
      </div>
      <div
        className={styles.yearFilters}
        role="group"
        aria-labelledby="archive-heading"
      >
        {years.map(year => (
          <button
            key={year}
            type="button"
            aria-pressed={yearFilter === year}
            onClick={() => {
              const next = yearFilter === year ? null : year;
              setYearFilter(next);
            }}
          >
            {year}{" "}
            <span className={styles.yearCount}>
              {posts.filter(post => post.year === year).length}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.archiveSplit}>
        <div
          className={styles.archiveColumn}
          key={yearFilter ?? "timeline"}
          data-switch
        >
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
                    return (
                      <li key={post.slug} className={styles.entryRow}>
                        <time dateTime={post.date}>{post.formattedDate}</time>
                        <div className={styles.entryBody}>
                          <Link
                            href={`/writing/${post.slug}`}
                            lang={post.language}
                          >
                            {post.title}
                          </Link>
                          {post.readingTime && (
                            <span className={styles.minutes}>
                              {post.readingTime} min
                            </span>
                          )}
                          <p
                            className={styles.archiveExcerpt}
                            lang={post.language}
                          >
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
      </div>
    </section>
  );
}
