import MediaView from "../../components/MediaView";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import {createMetadata} from "../../lib/metadata";
import {getAllPhotos, getAllVideos} from "../../lib/content/media";
import {formatDate} from "../../lib/utils";
import styles from "./media-editorial.module.scss";

export const metadata = createMetadata({
  title: "Multimedia",
  description: "Photographs and moving images by Echo Chen.",
  path: "/multimedia"
});

export default async function MultimediaPage() {
  const [photos, videos] = await Promise.all([getAllPhotos(), getAllVideos()]);
  const photo = photos.find(item => item.cover.startsWith("/"));

  return (
    <main className={styles.paper}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Multimedia",
          description: "Photographs and moving images by Echo Chen.",
          url: "https://www.chenchen-echo.com/multimedia"
        }}
      />
      <header className={styles.mediaCompactHeader}>
        <div className={styles.mediaCompactGrid}>
          <div data-reveal="hero">
            <p className={styles.kicker}>The visual archive</p>
            <h1>Multimedia</h1>
            <p className={styles.mastDeck}>
              Documentary films and short stories from my service-learning work.
            </p>
            <nav className={styles.mediumLinks} aria-label="Browse multimedia">
              <a href="#media-sections-heading">Browse archive</a>
              {videos.length > 0 && <a href="#featured-films-heading">Films</a>}
              <Link href="/multimedia/photos">Photos</Link>
              <Link href="/multimedia/videos">Videos</Link>
            </nav>
          </div>
          <figure
            className={styles.compactPlate}
            data-reveal="hero-art"
            data-hero-motion="media"
          >
            <MediaView
              src="/content/visuals/multimedia/multimedia-hero.webp"
              label="Illustrated multimedia archive overview"
            >
              <img
                src="/content/visuals/multimedia/multimedia-hero.webp"
                alt="Illustrated multimedia archive overview"
                width={1672}
                height={941}
                decoding="async"
              />
            </MediaView>
            <figcaption>Illustrated archive emblem</figcaption>
          </figure>
        </div>
      </header>

      {videos.length > 0 && (
        <div className={styles.cinema}>
          <section
            className={styles.featuredFilms}
            data-reveal="section"
            aria-labelledby="featured-films-heading"
          >
            <div className={styles.sectionBar}>
              <div>
                <p className={styles.kicker}>Screening room</p>
                <h2 id="featured-films-heading">Films in focus</h2>
              </div>
              <Link href="/multimedia/videos" className={styles.backLink}>
                All videos ({videos.length}) →
              </Link>
            </div>
            <div className={styles.filmStripGrid}>
              {videos.map(video => (
                <article key={video.id} className={styles.filmStripCard}>
                  {video.embedUrl ? (
                    <MediaView
                      film
                      src={video.embedUrl}
                      className={styles.filmFrameLink}
                      label={video.title}
                    >
                      <img
                        src={video.thumbnail}
                        alt={`Thumbnail for ${video.title}`}
                        loading="eager"
                        decoding="async"
                      />
                      <span className={styles.playBadge} aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="currentColor"
                          focusable="false"
                        >
                          <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                        </svg>
                      </span>
                    </MediaView>
                  ) : null}
                  <div className={styles.filmStripBody}>
                    <p className={styles.filmMeta}>
                      <time dateTime={video.date}>
                        {formatDate(video.date)}
                      </time>{" "}
                      · YouTube
                    </p>
                    <h3>{video.title}</h3>
                    {video.description ? (
                      <p className={styles.filmDesc}>{video.description}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      <section
        className={styles.sectionsBlock}
        data-reveal="section"
        aria-labelledby="media-sections-heading"
      >
        <div className={styles.sectionBar}>
          <div>
            <p className={styles.kicker}>Browse by medium</p>
            <h2 id="media-sections-heading">Photos &amp; videos</h2>
          </div>
        </div>
        <div className={styles.spreadCompact}>
          <section className={styles.stills}>
            <Link href="/multimedia/photos" className={styles.entry}>
              <img
                src={
                  photo?.cover ??
                  "/content/visuals/assets/page-heroes/photos-moments-places-stories-archive.jpg"
                }
                alt=""
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
              <p className={styles.kicker}>01 / Still images</p>
              <h2>Photos</h2>
            </Link>
            <p className={styles.entryCopy}>
              {photo
                ? "Photographs from the street and farther afield."
                : "Exhibition room reserved for upcoming curated photo sets."}
            </p>
            {!photo && (
              <p className={styles.artLabel}>Illustrated archive cover</p>
            )}
          </section>
          <section className={styles.motion}>
            <Link href="/multimedia/videos" className={styles.entry}>
              <img
                src="/content/visuals/assets/page-heroes/videos-filmmaking-editing-visual-stories.jpg"
                alt=""
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
              <p className={styles.kicker}>02 / Moving images</p>
              <h2>Videos</h2>
            </Link>
            <p className={styles.entryCopy}>
              Documentary cuts and short visual stories ({videos.length}{" "}
              published).
            </p>
            <p className={styles.artLabel}>Illustrated archive cover</p>
          </section>
        </div>
      </section>
    </main>
  );
}
