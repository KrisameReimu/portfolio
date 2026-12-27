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
  featured?: boolean;
  cover?: string;
};

export default function WritingExplorer({
  posts,
  years
}: {
  posts: WritingListItem[];
  years: string[];
}) {
  const [filter, setFilter] = useState("all");
  const [activeSlug, setActiveSlug] = useState(posts[0]?.slug);
  const collections = [
    {id: "all", label: "All essays", items: posts},
    {id: "featured", label: "Selected", items: posts.filter(post => post.featured)},
    ...["记忆", "媒体", "AI", "信仰"].map(tag => ({
      id: tag, label: tag, items: posts.filter(post => post.tags.includes(tag))
    }))
  ].filter(group => group.items.length);
  const byYear = years.map(year => ({
    id: year, label: year, items: posts.filter(post => post.year === year)
  }));
  const current = [...collections, ...byYear].find(group => group.id === filter);
  const filtered = current?.items ?? posts;
  const activePost = filtered.find(post => post.slug === activeSlug) ?? filtered[0];
  const groupedYears = years.filter(year => filtered.some(post => post.year === year));

  return (
    <section id="archive" className={styles.archiveSection} aria-labelledby="archive-heading">
      <div className={styles.archiveTopBar}>
        <h2 id="archive-heading">Collected essays</h2>
        <p className={styles.kicker} role="status">
          {filtered.length} of {posts.length} essays
        </p>
      </div>
      {[collections, byYear].map((groups, index) => {
        const label = index === 0 ? "Collection" : "Year";
        return (
          <div className={styles.yearFilters} role="group" aria-label={label} key={label}>
            <span>{label}</span>
            {groups.map(group => (
              <button
                key={group.id}
                type="button"
                aria-pressed={filter === group.id}
                onClick={() => {
                  setFilter(group.id);
                  setActiveSlug(group.items[0]?.slug);
                }}
              >
                {group.label}
              </button>
            ))}
          </div>
        );
      })}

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
