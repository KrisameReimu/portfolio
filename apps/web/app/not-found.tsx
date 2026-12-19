import Link from "next/link";
import styles from "./folio.module.scss";

export default function NotFound() {
  return (
    <main className={styles.folio}>
      <p className={styles.index}>The notebook / 404</p>
      <h1>Page not found</h1>
      <p>This address does not lead to a page in the archive.</p>
      <ul className={styles.entries}>
        <li><Link href="/" className={styles.back}>Back to Home</Link></li>
        <li><Link href="/writing" className={styles.back}>Browse the writing archive</Link></li>
      </ul>
    </main>
  );
}
