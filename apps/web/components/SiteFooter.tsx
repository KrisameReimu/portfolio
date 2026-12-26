import Link from "next/link";
import styles from "./editorial-chrome.module.scss";
import {siteMeta} from "../lib/site";

const internalLinks = [
  {href: "/writing", label: "Writing"},
  {href: "/multimedia", label: "Multimedia"},
  {href: "/multimedia/photos", label: "Photos"},
  {href: "/multimedia/videos", label: "Films & videos"},
  {href: "/projects", label: "Work"},
  {href: "/about", label: "About"},
  {href: "/contact", label: "Contact"}
] as const;

export default function SiteFooter() {
  return (
    <footer className={styles.colophon}>
      <div className={styles.footerFrame}>
        <div className={styles.footerIdentity}>
          <Link href="/" className={styles.wordmark}>
            Echo Chen
          </Link>
          <p>Essays, photographs, and small interactive things from Hong Kong.</p>
        </div>

        <div className={styles.footerNavGroup}>
          <nav className={styles.footerInternal} aria-label="Explore the archive">
            {internalLinks.map(({href, label}) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <nav className={styles.footerSocial} aria-label="Elsewhere and email">
            <a
              href={siteMeta.externalLinks.instagram}
              aria-label="Instagram"
              title="Instagram"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={siteMeta.externalLinks.threads}
              aria-label="Threads"
              title="Threads"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M19.25 10.6c-.42-4.1-3.15-6.6-7.1-6.6-4.4 0-7.65 3.35-7.65 8 0 4.7 3.25 8 7.8 8 2.85 0 5.15-1.15 6.45-3.1" />
                <path d="M15.4 11.4c-.1-2.2-1.4-3.4-3.45-3.4-1.85 0-3.25 1.15-3.4 2.75" />
                <path d="M15.35 12.15c-1.15-.75-2.6-1-3.95-.7-1.4.3-2.3 1.15-2.3 2.25 0 1.25 1.05 2.05 2.55 2.05 2.1 0 3.7-1.4 3.7-4.05V10.5c0 2.5 1.15 3.9 2.65 3.9 1.25 0 2.05-.95 2.05-2.6 0-1.15-.3-2.15-.8-2.95" />
              </svg>
            </a>
            <a
              href={siteMeta.externalLinks.github}
              aria-label="GitHub"
              title="GitHub"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
              </svg>
            </a>
            <a
              href={siteMeta.externalLinks.linkedin}
              aria-label="LinkedIn"
              title="LinkedIn"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
            <a
              href={siteMeta.externalLinks.youtube}
              aria-label="YouTube"
              title="YouTube"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
              </svg>
            </a>
            <a
              href={`mailto:${siteMeta.externalLinks.email}`}
              aria-label="Email"
              title="Email"
              className={styles.socialLink}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3.5 7 8.5 6 8.5-6" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
