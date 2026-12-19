import Link from "next/link";
import styles from "../folio.module.scss";
import {createMetadata} from "../../lib/metadata";
import {aboutCopy} from "../../lib/site";

export const metadata = createMetadata({
  title: "Recognition",
  description: "Selected awards and recognition for Echo Chen.",
  path: "/awards"
});

export default function RecognitionPage() {
  return (
    <main className={styles.folio}>
      <p className={styles.index}>About / Colophon</p>
      <h1>Recognition</h1>
      <ul className={styles.entries}>
        {aboutCopy.recognition.map(item => <li key={item}>{item}</li>)}
      </ul>
      <Link href="/about#recognition" className={styles.back}>Back to About</Link>
    </main>
  );
}
