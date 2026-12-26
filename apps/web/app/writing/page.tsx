import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import styles from "./writing.module.scss";
import WritingExplorer, {type WritingListItem} from "./WritingExplorer";
import {
  getAllWritingPosts,
  getFeaturedWritingPosts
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
  const [featured, posts] = await Promise.all([
    getFeaturedWritingPosts(3),
    getAllWritingPosts()
  ]);
  const lead = posts.find(post => post.slug === "flowers-beyond-the-glass") ?? featured[0] ?? posts[0];
  const selected = featured.filter(post => post.slug !== lead?.slug).slice(0, 2);
  const years = [...new Set(posts.map(post => post.date.slice(0, 4)))];

  const explorerPosts: WritingListItem[] = posts.map(post => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    formattedDate: formatDate(post.date),
    year: post.date.slice(0, 4),
    summary: post.summary,
    language: post.language,
    readingTime: post.readingTime,
    tags: post.tags,
    cover: post.cover
  }));

  return (
    <main className={styles.paper}>
      <header className={styles.literaryMast}>
        <div className={styles.literaryMastInner}>
          <div className={styles.literaryTitleCol} data-reveal="hero">
            <p className={styles.kicker}>Echo Chen / The essay archive</p>
            <h1>Writing</h1>
            <p className={styles.mastheadDeck}>
              Essays on books, city life, and the ways we see the world.
            </p>
            <p className={styles.colophonStats}>
              {posts.length} essays · {years[years.length - 1]}–{years[0]} ·{" "}
              <a href="/feed.xml">RSS</a>
            </p>
          </div>
          <figure className={styles.colophonPlate} data-reveal="hero-art">
            <img
              src="/content/visuals/assets/page-heroes/writing-essays-reflections-stories-notes.jpg"
              alt="Illustrated desk artwork for the Writing section"
              width={1672}
              height={941}
              decoding="async"
            />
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
        <section className={styles.lead} data-reveal="section">
          {lead.cover ? <img className={styles.cover} src={lead.cover} alt="" /> : null}
          <div>
            <p className={styles.kicker}>01 / Opening essay</p>
            <h2><Link href={`/writing/${lead.slug}`} lang={lead.language}>{lead.title}</Link></h2>
            <p lang={lead.language}>{lead.summary}</p>
            <Link className={styles.read} href={`/writing/${lead.slug}`}>Read the essay →</Link>
          </div>
        </section>
      ) : null}
      {selected.length ? (
        <section className={styles.chapter} data-reveal="section">
          <p className={styles.kicker}>02 / Selected essays</p>
          <h2>Selected reading</h2>
          <div className={styles.selectedGrid}>
            {selected.map(post => (
              <article key={post.slug} className={styles.selectedCard}>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <h3><Link href={`/writing/${post.slug}`} lang={post.language}>{post.title}</Link></h3>
                <p lang={post.language}>{post.summary}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <WritingExplorer posts={explorerPosts} years={years} />
      </div>
    </main>
  );
}
