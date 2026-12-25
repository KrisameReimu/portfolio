import Image from "next/image";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import {getAllPhotos, getAllVideos} from "../lib/content/media";
import {getAllWritingPosts} from "../lib/content/writing";
import {createMetadata} from "../lib/metadata";
import {siteMeta} from "../lib/site";
import {createItemListJsonLd} from "../lib/structured-data";
import styles from "./home-editorial.module.scss";

const intro =
  "I build tools for learning, and use writing and visual stories to make sense of the world.";
const leadEssaySlug = "flowers-beyond-the-glass";
const companionSlug = "never-let-me-go-in-a-copyable-future";

const flow = [
  {name: "Submit", path: "M12 16V3m-5 5 5-5 5 5M4 13v7h16v-7"},
  {name: "Feedback", path: "M4 4h16v12H9l-5 4V4Z"},
  {name: "Revise", path: "m4 16 12-12 4 4L8 20H4v-4Zm9-9 4 4"},
];

const milestones = [
  {year: "2024", title: "Sasagawa Cup", note: "Second Prize (individual)", href: "https://www.lib.polyu.edu.hk/publications/2025/01/japan_writing_contest/"},
  {year: "2025", title: "WAIE", note: "First-author paper", href: "https://doi.org/10.1109/WAIE67422.2025.11381214"},
  {year: "2026", title: "QS Reimagine Education", note: "Team shortlist", href: "https://qsrea.evessiocloud.com/Reimagine2026/en/page/innovations-directory-2026"},
];
const portraitPath =
  "/content/visuals/assets/page-heroes/home-echo-chen-portrait.webp";

export const metadata = createMetadata({
  title: "Learning tools, writing, and visual stories in Hong Kong",
  description: intro,
  path: "/"
});

export default async function HomePage() {
  const [posts, photos, videos] = await Promise.all([
    getAllWritingPosts(),
    getAllPhotos(),
    getAllVideos()
  ]);
  const featuredVideo = videos.find(video => video.id === "bridge-the-digital-divide");
  const leadEssay = posts.find(post => post.slug === leadEssaySlug);
  const featuredPosts = [leadEssaySlug, companionSlug].flatMap(slug =>
    posts.filter(post => post.slug === slug)
  );

  return (
    <main className={styles.home}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: siteMeta.siteName,
              url: siteMeta.siteUrl,
              description: siteMeta.defaultDescription
            },
            {
              "@type": "Person",
              name: siteMeta.ownerName,
              alternateName: siteMeta.ownerNameZh,
              url: siteMeta.siteUrl + "/about",
              sameAs: [
                siteMeta.externalLinks.github,
                siteMeta.externalLinks.linkedin,
                siteMeta.externalLinks.youtube,
                siteMeta.externalLinks.instagram,
                siteMeta.externalLinks.threads
              ],
              jobTitle: "Creative technologist and writer"
            },
            {
              "@type": "WebPage",
              name: "Home",
              description: intro,
              url: siteMeta.siteUrl
            },
            createItemListJsonLd(
              "Selected essays",
              featuredPosts.map(post => ({
                name: post.title,
                path: "/writing/" + post.slug,
                description: post.summary
              }))
            )
          ]
        }}
      />

      <section className={styles.masthead} aria-labelledby="home-title">
        <div className={styles.hero}>
          <div className={styles.identity}>
            <h1 id="home-title">Echo Chen</h1>
            <p className={styles.intro}>{intro}</p>
            <Link className={styles.action} href={leadEssay ? "/writing/" + leadEssay.slug : "/writing"}>
              {leadEssay ? "Read my latest essay" : "Explore writing"} <span aria-hidden="true">→</span>
              {leadEssay && <span className={styles.visuallyHidden}>: 《{leadEssay.title}》</span>}
            </Link>
            <p className={styles.location}>Hong Kong</p>
          </div>
          <figure className={styles.portrait}>
            <Image src={portraitPath} width={451} height={657}
              alt="Illustrated portrait of Echo Chen wearing black-rimmed glasses"
              fetchPriority="high" loading="eager" unoptimized />
            <figcaption>Technology /<br />Learning /<br />Literature /<br />Visual storytelling</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.writing} aria-labelledby="writing-title">
        <div className={styles.band}>
          <header><h2 id="writing-title">Featured writing</h2><Link href="/writing">All writing →</Link></header>
          {featuredPosts.map(post => (
            <article className={styles.essay} key={post.slug}>
              {post.slug === leadEssaySlug && <Image src="/content/writing/flowers-beyond-the-glass/cover.webp"
                width={1922} height={818} alt="" unoptimized />}
              <div>
                <p className={styles.eyebrow}>Essay</p>
                <h3 lang="zh-Hans">《{post.slug === companionSlug ? "莫失莫忘" : post.title}》</h3>
                {post.slug === companionSlug && <p className={styles.excerpt} lang="zh-Hans">{post.summary}</p>}
                <Link href={"/writing/" + post.slug}>Read essay <span aria-hidden="true">→</span><span className={styles.visuallyHidden}>: {post.title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.work} aria-labelledby="work-title">
        <div className={styles.band}>
          <header><h2 id="work-title">Where these interests meet</h2></header>
          <div>
            <h3><span className={styles.index}>01 /</span> PolyU AI-supported database learning</h3>
            <ol className={styles.flow} aria-label="Learning workflow">
              {flow.map(({name, path}) => (
                <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>{name}</li>
              ))}
            </ol>
          </div>
          <div className={styles.workCopy}>
            <p>A learning system at PolyU that uses AI to support database practice and iterative improvement.</p>
            <Link href="/projects/polyu-genai-sql-learning-platform">Explore the case →</Link>
          </div>
        </div>
      </section>

      {featuredVideo && (
        <section className={styles.screening} aria-labelledby="film-title">
          <div className={styles.band}>
            <header><h2 id="film-title">Selected multimedia</h2><Link href="/multimedia">Multimedia archive →</Link></header>
            <h3>{featuredVideo.title}</h3>
            <Link className={styles.film} href={featuredVideo.embedUrl ?? "/multimedia/videos"} aria-label={"Watch " + featuredVideo.title}>
              <span
                className={styles.filmFrame}
                aria-hidden="true"
                style={featuredVideo.thumbnail ? {backgroundImage: `url("${featuredVideo.thumbnail}")`} : undefined}
              >
                <span className={styles.play}>▶</span>
              </span>
              <span>Watch →</span>
            </Link>
          </div>
        </section>
      )}

      <section className={styles.recognition} aria-labelledby="recognition-title">
        <div className={styles.band}>
          <header><h2 id="recognition-title">Selected milestones</h2><Link href="/projects">Work &amp; recognition →</Link></header>
          <ul>
            {milestones.map(({year, title, note, href}) => (
              <li key={year}><time dateTime={year}>{year}</time><div><a href={href}>{title}</a><p>{note}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.archive} aria-labelledby="photos-title">
        <div className={styles.band}>
          <header><h2 id="photos-title">Photos</h2><Link href="/multimedia/photos">Photo archive →</Link></header>
          {photos.length > 0 && <div className={styles.frames}>
            {photos.filter(photo => photo.cover && photo.title).slice(0, 3).map(photo =>
              <Link key={photo.id} href={"/multimedia/photos#photo-" + encodeURIComponent(photo.id)}>
                <Image width={480} height={320} src={photo.cover} alt={photo.title} unoptimized />
              </Link>
            )}
          </div>}
          <nav aria-label="More about Echo"><Link href="/about">About Echo →</Link><Link href="/contact">Contact →</Link></nav>
        </div>
      </section>
    </main>
  );
}
