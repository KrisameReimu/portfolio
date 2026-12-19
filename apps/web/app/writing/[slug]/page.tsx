import Link from "next/link";
import {notFound} from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import styles from "../writing.module.scss";
import {
  getAllWritingPosts,
  getWritingPostBySlug
} from "../../../lib/content/writing";
import {createMetadata} from "../../../lib/metadata";
import {siteMeta} from "../../../lib/site";
import {createBreadcrumbJsonLd} from "../../../lib/structured-data";
import {formatDate} from "../../../lib/utils";

export async function generateStaticParams() {
  const posts = await getAllWritingPosts();
  return posts.map(post => ({slug: post.slug}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const post = await getWritingPostBySlug(slug);

  if (!post) {
    return createMetadata({
      title: "Writing",
      path: `/writing/${slug}`
    });
  }

  return createMetadata({
    title: post.title,
    description: post.summary,
    path: `/writing/${post.slug}`,
    type: "article"
  });
}

export default async function WritingDetailPage({
  params
}: {
  params: Promise<{slug: string}>;
}) {
  const {slug} = await params;
  const [post, posts] = await Promise.all([
    getWritingPostBySlug(slug),
    getAllWritingPosts()
  ]);

  if (!post) notFound();

  const currentIndex = posts.findIndex(entry => entry.slug === post.slug);
  const adjacent = [
    {entry: posts[currentIndex + 1], label: "Next essay"},
    {entry: posts[currentIndex - 1], label: "Previous essay"}
  ];
  const html = stripRepeatedTitle(post.html || "", post.title);

  return (
    <main className={styles.paper}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.summary,
              datePublished: post.date,
              author: {
                "@type": "Person",
                name: siteMeta.ownerName,
                url: `${siteMeta.siteUrl}/about`
              },
              mainEntityOfPage: `${siteMeta.siteUrl}/writing/${post.slug}`
            },
            createBreadcrumbJsonLd([
              {name: "Home", path: "/"},
              {name: "Writing", path: "/writing"},
              {name: post.title, path: `/writing/${post.slug}`}
            ])
          ]
        }}
      />

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <Link className={styles.read} href="/writing">← Back to Writing</Link>
          <h1>{post.title}</h1>
          <div className={styles.byline}>
            <span>{siteMeta.ownerName}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.readingTime ? <span>{post.readingTime} min read</span> : null}
          </div>
          {post.summary ? <p className={styles.dek}>{post.summary}</p> : null}
          {post.tags.length ? <p className={styles.tags}>{post.tags.slice(0, 2).join(" · ")}</p> : null}
        </header>
        <div className={styles.prose} dangerouslySetInnerHTML={{__html: html}} />
        {post.distribution?.wechatUrl ? (
          <p className={styles.source}><a href={post.distribution.wechatUrl}>Also on WeChat</a></p>
        ) : null}
      </article>
      <nav className={styles.continue} aria-labelledby="continue-reading">
        <h2 id="continue-reading">Continue reading</h2>
        <ul className={styles.entries}>
          {adjacent.map(({entry, label}) => entry ? (
            <li key={entry.slug}>
              <span className={styles.kicker}>{label}</span>
              <div><Link href={`/writing/${entry.slug}`}>{entry.title}</Link><p>{entry.summary}</p></div>
            </li>
          ) : null)}
        </ul>
        <Link className={styles.read} href="/writing">← All essays</Link>
      </nav>
    </main>
  );
}

// The approved Markdown remains intact. Suppress only an identical leading H1
// in the rendered reading view, not distinct headings or later source text.
function stripRepeatedTitle(html: string, title: string): string {
  return html.replace(/^\s*<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/i, (heading, inside: string) => {
    const normalized = inside.replace(/<[^>]*>/g, "")
      .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/\s+/g, " ").trim().normalize("NFC");
    return normalized === title.replace(/\s+/g, " ").trim().normalize("NFC") ? "" : heading;
  });
}
