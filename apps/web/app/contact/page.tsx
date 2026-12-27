import type {Metadata} from "next";
import Link from "next/link";
import styles from "../folio.module.scss";
import {routeCompatibility, siteMeta} from "../../lib/site";

const destination = routeCompatibility.contact;

export const metadata: Metadata = {
  title: "Contact - About Echo Chen",
  alternates: {canonical: new URL("/about", siteMeta.siteUrl)},
  robots: {index: false, follow: true}
};

// Retain the former public URL for bookmarks and external links.
export default function ContactPermalink() {
  return (
    <main className={styles.folio}>
      <meta httpEquiv="refresh" content={"0;url=" + destination} />
      <h1>Contact</h1>
      <Link href={destination}>Find contact details on About</Link>
    </main>
  );
}
