import Link from "next/link";
import MediaView from "../../../components/MediaView";
import {getAllPhotos} from "../../../lib/content/media";
import {createMetadata} from "../../../lib/metadata";
import {formatDate} from "../../../lib/utils";
import styles from "./gallery.module.scss";

export const metadata = createMetadata({
  title: "Photos",
  description: "Photography by Echo Chen.",
  path: "/multimedia/photos"
});

export default async function MultimediaPhotosPage() {
  const photos = (await getAllPhotos()).filter(
    photo => photo.cover && photo.title
  );

  return (
    <main className={styles.gallery} id="photo-archive">
      <header className={styles.heading}>
        <div className={styles.headingGrid}>
          <div data-reveal="hero">
        <Link className={styles.quietLink} href="/multimedia">
          ← Multimedia
        </Link>
        <h1>Photography</h1>
        {photos.length ? (
          <p>
            {photos.length} {photos.length === 1 ? "photograph" : "photographs"}{" "}
            by Echo Chen
          </p>
        ) : (
          <p>No photo collection has been published here yet.</p>
        )}
          </div>
          <figure className={styles.heroArt} data-reveal="hero-art" data-hero-motion="photos">
            <MediaView src="/content/visuals/assets/page-heroes/photos-moments-places-stories-archive.jpg" label="Illustrated photography archive cover">
              <img src="/content/visuals/assets/page-heroes/photos-moments-places-stories-archive.jpg"
                alt="Illustrated photography archive cover" width={1672} height={941} decoding="async" />
            </MediaView>
            <figcaption>Illustrated archive cover</figcaption>
          </figure>
        </div>
      </header>

      {photos.length ? (
        <>
          <nav className={styles.index} aria-label="Choose a photograph">
            {photos.map(photo => (
              <Link
                key={photo.id}
                href={"#photo-" + encodeURIComponent(photo.id)}
              >
                <img src={photo.cover} alt="" loading="lazy" decoding="async" />
                <span>{photo.title}</span>
              </Link>
            ))}
          </nav>

          <section className={styles.printSequence} aria-label="Photographs">
            {photos.map(photo => (
              <figure
                key={photo.id}
                id={"photo-" + photo.id}
                className={styles.print}
              >
                <a
                  href={photo.url}
                  aria-label={"Open original image: " + photo.title}
                >
                  <img
                    src={photo.cover}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <figcaption>
                  <h2>{photo.title}</h2>
                  <p>
                    {photo.date ? (
                      <time dateTime={photo.date}>
                        {formatDate(photo.date)}
                      </time>
                    ) : null}
                    {photo.location ? <span>{photo.location}</span> : null}
                    {photo.device ? <span>{photo.device}</span> : null}
                  </p>
                  <Link className={styles.quietLink} href="#photo-archive">
                    Back to the contact sheet
                  </Link>
                </figcaption>
              </figure>
            ))}
          </section>
        </>
      ) : (
        <section
          className={styles.unpublished}
          aria-labelledby="notebook-title"
        >
          <img
            src="/content/writing/flowers-beyond-the-glass/near.webp"
            alt="Published illustration accompanying Flowers Beyond the Glass"
            width={960}
            height={640}
            decoding="async"
          />
          <div>
            <p className={styles.label}>From the notebook · Illustration</p>
            <h2 id="notebook-title">《玻璃外的花》</h2>
            <p>This is artwork from the essay, not a photograph.</p>
            <Link
              className={styles.quietLink}
              href="/writing/flowers-beyond-the-glass"
            >
              Read the essay
            </Link>
          </div>
        </section>
      )}
      <footer className={styles.foot}>
        <Link className={styles.quietLink} href="/">
          Back to Home
        </Link>
        <Link className={styles.quietLink} href="/multimedia/videos">
          Films and videos
        </Link>
      </footer>
    </main>
  );
}
