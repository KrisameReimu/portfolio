import Link from "next/link";
import styles from "../folio.module.scss";
import {getNowState} from "../../lib/content/site";
import {createMetadata} from "../../lib/metadata";

export const metadata = createMetadata({
  title: "Now",
  description: "Echo Chen’s current focus and next steps.",
  path: "/now"
});

export default async function NowPage() {
  const now = await getNowState();

  return (
    <main className={styles.folio}>
      <p className={styles.index}>About / Field notes</p>
      <h1>Now</h1>
      {now?.doing || now?.nextActions ? <ul className={styles.entries}>
        {now?.doing ? <li><h2>Doing</h2><p>{now.doing}</p></li> : null}
        {now?.nextActions ? <li><h2>Next</h2><p>{now.nextActions}</p></li> : null}
      </ul> : <p>No new field note is published here right now.</p>}
      <Link href="/about#now" className={styles.back}>Back to About</Link>
    </main>
  );
}
