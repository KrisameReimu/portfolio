import MediaView from "../../../components/MediaView";
import Link from "next/link";
import {getAllVideos} from "../../../lib/content/media";
import {createMetadata} from "../../../lib/metadata";
import {formatDate} from "../../../lib/utils";
import styles from "../media-editorial.module.scss";

export const metadata = createMetadata({
  title: "Videos",
  description: "A year-first archive of documentary, showcase, and visual storytelling work.",
  path: "/multimedia/videos"
});

export default async function MultimediaVideosPage() {
  const videos = await getAllVideos();
  const years = [...new Set(videos.map(video => video.year))];

  return (
    <main className={styles.paper}>
      <header className={styles.mast}>
        <div className={styles.videoMastGrid}>
          <div data-reveal="hero">
            <Link className={styles.backLink} href="/multimedia">← Multimedia</Link>
            <h1>Videos</h1>
            <p className={styles.mastDeck}>Documentary, showcase and visual storytelling work.</p>
          </div>
          <figure className={styles.heroArt} data-reveal="hero-art" data-hero-motion="media">
            <MediaView src="/content/visuals/assets/page-heroes/videos-filmmaking-editing-visual-stories.jpg" label="Illustrated filmmaking and editing desk artwork for the Videos section">
              <img
                src="/content/visuals/assets/page-heroes/videos-filmmaking-editing-visual-stories.jpg"
                alt="Illustrated filmmaking and editing desk artwork for the Videos section"
                width={1672}
                height={941}
                decoding="async"
              />
            </MediaView>
            <figcaption>Illustrated section artwork</figcaption>
          </figure>
        </div>
      </header>
      <div className={styles.archive}>
        {!videos.length && <p className={styles.empty}>No video work is published yet.</p>}
        {years.map(year => (
          <section key={year} className={styles.reel} data-reveal="section">
            <h2 className={styles.reelYear}>{year || "Undated"}</h2>
            {videos.filter(video => video.year === year).map(video => (
              <article key={video.id} className={styles.film}>
                <div className={styles.filmPreview}>
                  {video.embedUrl ? (
                    <a
                      href={video.embedUrl}
                      className={styles.filmFrameLink}
                      aria-label={`Play ${video.title}`}
                    >
                      {video.thumbnail ? (
                        <img
                          src={video.thumbnail}
                          alt={`Thumbnail for ${video.title}`}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className={styles.filmSlate} aria-hidden="true">
                          <span>Moving images</span>
                          <span>{video.year || "Film archive"}</span>
                        </div>
                      )}
                      <span className={styles.playBadge} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" focusable="false">
                          <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                        </svg>
                      </span>
                    </a>
                  ) : video.thumbnail ? (
                    <img
                      src={video.thumbnail}
                      alt={`Thumbnail for ${video.title}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className={styles.filmSlate} aria-hidden="true">
                      <span>Moving images</span>
                      <span>{video.year || "Film archive"}</span>
                    </div>
                  )}
                </div>
                <div className={styles.filmBody}>
                  <p className={styles.filmMeta}>
                    <time dateTime={video.date}>{formatDate(video.date)}</time>
                    {video.platform && <> · {video.platform === "youtube" ? "YouTube" : video.platform}</>}
                  </p>
                  <h3>{video.title}</h3>
                  {video.description && <p className={styles.filmDesc}>{video.description}</p>}
                  {video.embedUrl && (
                    <a
                      href={video.embedUrl}
                      className={styles.watchButton}
                      aria-label={`Watch ${video.title}`}
                    >
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true" focusable="false">
                        <path d="M8 5.14v13.72L19 12 8 5.14Z" />
                      </svg>
                      <span>Watch video</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
