import Link from "next/link";
import styles from "../folio.module.scss";
import {createMetadata} from "../../lib/metadata";

export const metadata = createMetadata({
  title: "Recognition",
  description: "Selected awards and recognition for Echo Chen, consolidated under Work & Recognition.",
  path: "/awards"
});

export default function RecognitionPage() {
  return (
    <main className={styles.folio}>
      <header className={styles.folioHeader}>
        <div data-reveal="hero">
          <p className={styles.index}>Work &amp; Recognition / Archive route</p>
          <h1>Recognition</h1>
          <p className={styles.lead}>
            Verified awards, research papers, and competition milestones are now consolidated alongside projects in Work &amp; Recognition.
          </p>
        </div>
        <figure className={styles.heroArt} data-reveal="hero-art">
          <img
            src="/content/visuals/assets/page-heroes/awards-recognition-milestones-achievements.jpg"
            alt="Illustrated recognition board for awards and milestones"
            width={1672}
            height={941}
            decoding="async"
          />
          <figcaption>Illustrated recognition board</figcaption>
        </figure>
      </header>
      <div className={styles.actions} data-reveal="section">
        <Link href="/projects#recognition" className={styles.back}>
          Open Work &amp; Recognition →
        </Link>
        <Link href="/about" className={styles.back}>
          Back to About
        </Link>
      </div>
    </main>
  );
}
