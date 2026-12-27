import type {Metadata} from "next";
import {siteMeta} from "../../../lib/site";
import Link from "next/link";

const destination = "/projects#sasagawa-cup-2024";

export const metadata: Metadata = {
  title: "Sasagawa Cup 2024 · Work & Recognition",
  alternates: {canonical: new URL("/projects", siteMeta.siteUrl)},
  robots: {index: false, follow: true}
};

// Static export has no request-time redirects. Keep a link for readers who block refresh.
export default function AwardPermalink() {
  return (
    <main>
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <Link href={destination}>Sasagawa Cup 2024 · Work &amp; Recognition →</Link>
    </main>
  );
}
