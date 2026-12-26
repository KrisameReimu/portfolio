import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import styles from "./writing.module.scss";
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

  return (
    <main className={styles.paper}>
      <header className={styles.masthead}>
        <div className={styles.mastheadInner}>
          <div>
            <p className={styles.kicker}>Echo Chen / The essay archive</p>
            <h1>Writing</h1>
            <p className={styles.mastheadDeck}>
              Essays on books, city life, and the ways we see the world.
            </p>
          </div>
          <figure className={styles.heroArt}>
            <img
              src="/content/visuals/assets/page-heroes/writing-essays-reflections-stories-notes.jpg"
              alt="Illustrated desk artwork for the Writing section"
              width={1672}
              height={941}
              decoding="async"
            />
            <figcaption>Illustrated section artwork</figcaption>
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
        <section className={styles.lead}>
          {lead.cover ? <img className={styles.cover} src={lead.cover} alt="" /> : null}
          <div>
            <p className={styles.kicker}>01 / Opening essay</p>
            <h2><Link href={`/writing/${lead.slug}`} lang={lead.language}>{lead.title}</Link></h2>
            <p lang={lead.language}>{lead.summary}</p>
            <Link className={styles.read} href={`/writing/${lead.slug}`}>Read the essay</Link>
          </div>
        </section>
      ) : null}
      {selected.length ? (
        <section className={styles.chapter}>
          <p className={styles.kicker}>02 / Selected essays</p>
          <h2>Selected reading</h2>
          <ul className={styles.entries}>
            {selected.map(post => (
              <li key={post.slug}>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <div><h3><Link href={`/writing/${post.slug}`} lang={post.language}>{post.title}</Link></h3><p lang={post.language}>{post.summary}</p></div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className={styles.chapter}>
        <div className={styles.chapterHeader}>
          <div><p className={styles.kicker}>Archive / All essays</p><h2>By year</h2></div>
          <a className={styles.read} href="/feed.xml">RSS feed</a>
        </div>
        {years.map(year => (
          <section key={year} className={styles.year} aria-labelledby={`year-${year}`}>
            <h3 id={`year-${year}`}>{year}</h3>
            <ul className={styles.entries}>
              {posts.filter(post => post.date.startsWith(year)).map(post => (
                <li key={post.slug}>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <Link href={`/writing/${post.slug}`} lang={post.language}>{post.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
      </div>
    </main>
  );
}
