import Image from "next/image";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import {getAllPhotos, getAllVideos} from "../lib/content/media";
import {getAllWritingPosts} from "../lib/content/writing";
import {createMetadata} from "../lib/metadata";
import {siteMeta} from "../lib/site";
import {createItemListJsonLd} from "../lib/structured-data";
import {formatDate} from "../lib/utils";
import styles from "./home-editorial.module.scss";

const intro =
  "I write essays, take photographs, and make small interactive things in Hong Kong.";
const leadEssaySlug = "flowers-beyond-the-glass";
const photoPath = "/multimedia/photos";
const flowerArt = [
  {
    name: "Essay cover",
    source: "/content/writing/flowers-beyond-the-glass/cover.webp"
  },
  {
    name: "Far away",
    source: "/content/writing/flowers-beyond-the-glass/far.webp"
  },
  {
    name: "Nearby",
    source: "/content/writing/flowers-beyond-the-glass/near.webp"
  }
];
const portraitPath =
  "/content/visuals/assets/page-heroes/home-echo-chen-portrait.webp";

export const metadata = createMetadata({
  title: "Writer, photographer, and maker in Hong Kong",
  description: intro,
  path: "/"
});

export default async function HomePage() {
  const [posts, photos, videos] = await Promise.all([
    getAllWritingPosts(),
    getAllPhotos(),
    getAllVideos()
  ]);
  const contactSheet = photos
    .filter(photo => photo.cover && photo.title)
    .slice(0, 3);
  const featuredVideo = videos.find(
    video => video.id === "bridge-the-digital-divide"
  );
  const leadEssay = posts.find(post => post.slug === leadEssaySlug);
  const selected = posts
    .filter(post => post.slug !== leadEssaySlug && post.featured)
    .slice(0, 2);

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
                siteMeta.externalLinks.youtube
              ],
              jobTitle: "Writer, photographer, and interactive maker"
            },
            {
              "@type": "WebPage",
              name: "Home",
              description: intro,
              url: siteMeta.siteUrl
            },
            createItemListJsonLd(
              "Selected essays",
              [...(leadEssay ? [leadEssay] : []), ...selected].map(post => ({
                name: post.title,
                path: "/writing/" + post.slug,
                description: post.summary
              }))
            )
          ]
        }}
      />

      <section className={styles.masthead} aria-labelledby="home-title">
        <div className={styles.mastheadInner}>
          <div className={styles.identity}>
            <p className={styles.kicker}>An independent notebook · Hong Kong</p>
            <h1 id="home-title">Echo Chen</h1>
            <p className={styles.intro}>{intro}</p>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.print}>
              <Image
                src={portraitPath}
                width={451}
                height={657}
                alt="Illustrated portrait of Echo Chen wearing black-rimmed glasses"
                fetchPriority="high"
                loading="eager"
                unoptimized
              />
            </div>
            <figcaption>Illustrated portrait</figcaption>
          </figure>
          {leadEssay ? (
            <div className={styles.entry}>
              <span className={styles.registrationMark} aria-hidden="true" />
              <Link
                className={styles.action}
                href={"/writing/" + leadEssay.slug}
              >
                <span lang="zh-Hans">《{leadEssay.title}》</span>
                <span className={styles.actionLabel}>Read essay</span>
              </Link>
            </div>
          ) : (
            <div className={styles.entry}>
              <Link className={styles.action} href="/writing">
                Read the writing archive
              </Link>
            </div>
          )}
        </div>
      </section>

      <div className={styles.paper}>
        <section className={styles.reading} aria-labelledby="selected-title">
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.label}>The notebook</p>
              <h2 id="selected-title">Selected writing</h2>
            </div>
            <Link className={styles.secondaryLink} href="/writing">
              All writing
            </Link>
          </header>
          <div className={styles.essayList}>
            {selected.map(post => (
              <article className={styles.essay} key={post.slug}>
                <time className={styles.date} dateTime={post.date}>
                  {formatDate(post.date)}
                </time>
                <h3 lang="zh-Hans">
                  <Link href={"/writing/" + post.slug}>{post.title}</Link>
                </h3>
                <p lang="zh-Hans">{post.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.contactSheet}
          aria-labelledby="contact-sheet"
        >
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.label}>Contact sheet</p>
              <h2 id="contact-sheet">
                {contactSheet.length
                  ? "Photography"
                  : "Illustrations from the notebook"}
              </h2>
            </div>
            <Link className={styles.secondaryLink} href={photoPath}>
              Photo archive
            </Link>
          </header>
          <div className={styles.frames}>
            {contactSheet.length
              ? contactSheet.map(photo => (
                  <figure className={styles.frame} key={photo.id}>
                    <Link
                      href={
                        photoPath + "#photo-" + encodeURIComponent(photo.id)
                      }
                    >
                      <img
                        src={photo.cover}
                        alt={photo.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <figcaption>{photo.title}</figcaption>
                  </figure>
                ))
              : flowerArt.map(art => (
                  <figure className={styles.frame} key={art.source}>
                    <img
                      src={art.source}
                      className={
                        art.name === "Essay cover" ? styles.coverArt : undefined
                      }
                      alt={
                        art.name + " illustration for Flowers Beyond the Glass"
                      }
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>{art.name}</figcaption>
                  </figure>
                ))}
          </div>
          {!contactSheet.length ? (
            <p className={styles.frameNote}>
              Artwork from{" "}
              <Link href={"/writing/" + leadEssaySlug}>《玻璃外的花》</Link>,
              not photographs.
            </p>
          ) : null}
        </section>

        {featuredVideo ? (
          <section
            className={styles.screening}
            aria-labelledby="screening-title"
          >
            <p className={styles.label}>Selected film</p>
            <div>
              <h2 id="screening-title">{featuredVideo.title}</h2>
              <Link className={styles.secondaryLink} href="/multimedia/videos">
                More films and videos
              </Link>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
