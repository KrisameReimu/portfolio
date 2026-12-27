import MediaView from "../../components/MediaView";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import styles from "./writing.module.scss";
import WritingExplorer, {type WritingListItem} from "./WritingExplorer";
import {
  getAllWritingPosts,
  getWritingPostBySlug
} from "../../lib/content/writing";
import {createMetadata} from "../../lib/metadata";
import {createItemListJsonLd} from "../../lib/structured-data";
import {formatDate} from "../../lib/utils";

export const metadata = createMetadata({
  title: "Writing",
  description: "Essays, reflections, and long-form notes from Echo Chen.",
  path: "/writing"
});

export default async function WritingIndexPage() {
  const posts = await getAllWritingPosts();
  const lead = await getWritingPostBySlug("flowers-beyond-the-glass");
  // Quote only an unformatted opening paragraph from the published essay.
  const opening = lead?.html?.match(/<p>([^<&]+)<\/p>/)?.[1] ?? lead?.summary;
  const years = [...new Set(posts.map(post => post.date.slice(0, 4)))];

  const explorerPosts: WritingListItem[] = posts.map(post => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    formattedDate: formatDate(post.date),
    year: post.date.slice(0, 4),
    summary: post.summary,
    language: post.language,
    readingTime: post.readingTime
  }));

  return (
    <main className={styles.paper}>
      <header className={styles.literaryMast}>
        <div className={styles.literaryMastInner}>
          <div className={styles.literaryTitleCol} data-reveal="hero">
            <p className={styles.kicker}>Echo Chen · Essays</p>
            <h1>Writing</h1>
            <p className={styles.mastheadDeck}>
              Books, city life, and the ways we see the world.
            </p>
            <p className={styles.colophonStats}>
              <a href="#archive">{posts.length} essays ↓</a> ·{" "}
              {years[years.length - 1]}–{years[0]} · <a href="/feed.xml">RSS</a>
            </p>
          </div>
          <figure
            className={styles.colophonPlate}
            data-reveal="hero-art"
            data-hero-motion="writing"
          >
            <MediaView
              src="/content/visuals/assets/page-heroes/writing-essays-reflections-stories-notes.jpg"
              label="Illustrated desk artwork for the Writing section"
            >
              <img
                src="/content/visuals/assets/page-heroes/writing-essays-reflections-stories-notes.jpg"
                alt="Illustrated desk artwork for the Writing section"
                width={1672}
                height={941}
                decoding="async"
              />
            </MediaView>
            <figcaption>Desk plate · Illustrated section artwork</figcaption>
          </figure>
        </div>
      </header>
      <div className={styles.volume}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                name: "Writing",
                description: "Writing archive from Echo Chen",
                url: "https://www.chenchen-echo.com/writing"
              },
              createItemListJsonLd(
                "Writing archive",
                posts.map(post => ({
                  name: post.title,
                  path: `/writing/${post.slug}`,
                  description: post.summary
                }))
              )
            ]
          }}
        />

        {lead ? (
          <section className={styles.lead} aria-labelledby="opening-title">
            <div className={styles.openingTitle}>
              <p className={styles.kicker}>
                Opening essay ·{" "}
                <time dateTime={lead.date}>{formatDate(lead.date)}</time>
              </p>
              <h2 id="opening-title">
                <Link href={`/writing/${lead.slug}`} lang={lead.language}>
                  {lead.title}
                </Link>
              </h2>
            </div>
            {lead.cover ? (
              <Link
                className={styles.cover}
                href={`/writing/${lead.slug}`}
                aria-label={lead.title}
                lang={lead.language}
              >
                <img src={lead.cover} alt="" />
              </Link>
            ) : null}
            <div className={styles.openingText}>
              <blockquote lang={lead.language}>{opening}</blockquote>
              <Link className={styles.read} href={`/writing/${lead.slug}`}>
                Read the essay →
              </Link>
            </div>
          </section>
        ) : null}

        <WritingExplorer posts={explorerPosts} years={years} />
      </div>
    </main>
  );
}
