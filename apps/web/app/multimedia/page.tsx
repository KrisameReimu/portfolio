import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import {createMetadata} from "../../lib/metadata";
import {getAllPhotos} from "../../lib/content/media";
import styles from "./media-editorial.module.scss";

export const metadata = createMetadata({
  title: "Multimedia",
  description: "Photographs and moving images by Echo Chen.",
  path: "/multimedia"
});

export default async function MultimediaPage() {
  const photo = (await getAllPhotos()).find(item => item.cover.startsWith("/"));

  return (
    <main className={styles.paper}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Multimedia",
        description: "Photographs and moving images by Echo Chen.",
        url: "https://www.chenchen-echo.com/multimedia"
      }} />
      <header className={styles.mast}>
        <p className={styles.kicker}>The visual archive</p>
        <h1>Multimedia</h1>
        <p>Two ways to look: a still frame or a sequence.</p>
      </header>
      <div className={styles.spread}>
        <section className={styles.stills}>
          <Link href="/multimedia/photos" className={styles.entry}>
            <img
              src={photo?.cover ?? "/content/visuals/assets/page-heroes/photos-moments-places-stories-archive.jpg"}
              alt=""
            />
            <p className={styles.kicker}>01 / Still images</p>
            <h2>Photos</h2>
          </Link>
          <p>Photographs from the street and farther afield.</p>
          {!photo && <p className={styles.kicker}>Illustrated archive cover</p>}
        </section>
        <section className={styles.motion}>
          <Link href="/multimedia/videos" className={styles.entry}>
            <img
              src="/content/visuals/assets/page-heroes/videos-filmmaking-editing-visual-stories.jpg"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <p className={styles.kicker}>02 / Moving images</p>
            <h2>Videos</h2>
          </Link>
          <p>Documentary cuts and short visual stories.</p><p className={styles.kicker}>Illustrated archive cover</p>
        </section>
      </div>
    </main>
  );
}
