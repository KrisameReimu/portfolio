import Link from "next/link";
import styles from "./editorial-chrome.module.scss";
import {siteMeta} from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className={styles.colophon}>
      <div className={styles.footerFrame}>
        <div>
          <Link href="/" className={styles.wordmark}>Echo Chen</Link>
          <p>Essays, photographs, and small interactive things from Hong Kong.</p>
        </div>
        <nav aria-label="Explore the archive">
          <Link href="/writing">Writing</Link>
          <Link href="/multimedia/photos">Photos</Link>
          <Link href="/multimedia/videos">Films &amp; videos</Link>
          <Link href="/projects">Work</Link>
        </nav>
        <nav aria-label="About and elsewhere">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href={siteMeta.externalLinks.instagram}>Instagram</a>
          <a href={siteMeta.externalLinks.threads}>Threads</a>
          <a href={siteMeta.externalLinks.github}>GitHub</a>
          <a href={siteMeta.externalLinks.linkedin}>LinkedIn</a>
          <a href={siteMeta.externalLinks.youtube}>YouTube</a>
          <a href={`mailto:${siteMeta.externalLinks.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
