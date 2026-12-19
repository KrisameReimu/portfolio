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
        <Link className={styles.kicker} href="/multimedia">← Multimedia</Link>
        <h1>Videos</h1>
        <p>Documentary, showcase and visual storytelling work.</p>
      </header>
      <div className={styles.archive}>
        {!videos.length && <p className={styles.empty}>No video work is published yet.</p>}
        {years.map(year => (
          <section key={year} className={styles.reel}>
            <h2 className={styles.kicker}>{year || "Undated"}</h2>
            {videos.filter(video => video.year === year).map(video => (
              <article key={video.id} className={styles.film}>
                {video.thumbnail?.startsWith("/") ? (
                  <img src={video.thumbnail} alt="" loading="lazy" decoding="async" />
                ) : (
                  <div className={styles.filmSlate} aria-hidden="true">
                    <span>Moving images</span>
                    <span>{video.year || "Film archive"}</span>
                  </div>
                )}
                <div>
                  <p className={styles.kicker}>
                    <time dateTime={video.date}>{formatDate(video.date)}</time>
                    {video.platform && <> · {video.platform === "youtube" ? "YouTube" : video.platform}</>}
                  </p>
                  <h3>{video.title}</h3>
                  {video.description && <p>{video.description}</p>}
                  {video.embedUrl && (
                    <a href={video.embedUrl} className={styles.watch} aria-label={`Watch ${video.title}`}>
                      Watch video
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
