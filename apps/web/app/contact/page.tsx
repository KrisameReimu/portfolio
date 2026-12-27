import MediaView from "../../components/MediaView";
import CopyEmailButton from "./CopyEmailButton";
import styles from "./editorial.module.scss";
import {createMetadata} from "../../lib/metadata";
import {contactCopy, siteMeta} from "../../lib/site";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Echo Chen for project collaboration, research support, and media work.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <main className={styles.letter}>
      <header className={styles.letterMast}>
        <div className={styles.letterMastGrid}>
          <div data-reveal="hero">
            <p className={styles.kicker}>Correspondence</p>
            <h1>{contactCopy.title}</h1>
            <p className={styles.deck}>{contactCopy.summary}</p>
          </div>
          <figure className={styles.postcardCompact} data-reveal="hero-art">
            <MediaView src="/content/visuals/assets/page-heroes/contact-say-hello-collaborate-connect.jpg" label="Illustrated greeting artwork for the Contact page">
              <img
                src="/content/visuals/assets/page-heroes/contact-say-hello-collaborate-connect.jpg"
                alt="Illustrated greeting artwork for the Contact page"
                width={1672}
                height={941}
                decoding="async"
              />
            </MediaView>
            <figcaption>Illustrated greeting postcard</figcaption>
          </figure>
        </div>
      </header>
      <div className={styles.paper}>
        <section className={styles.contactGrid}>
          <article className={styles.contactCard}>
            <h2 className={styles.contactCardTitle}>Primary contact</h2>
            <p className={styles.contactLead}>
              Email is the best path for clear, durable communication.
            </p>
            <div className={styles.contactActions}>
              <a
                href={`mailto:${siteMeta.externalLinks.email}`}
                className={styles.email}
              >
                {siteMeta.externalLinks.email}
              </a>
              <CopyEmailButton email={siteMeta.externalLinks.email} />
              <a href={siteMeta.externalLinks.linkedin} className={styles.button}>
                LinkedIn
              </a>
              <a href={siteMeta.externalLinks.github} className={styles.button}>
                GitHub
              </a>
            </div>
          </article>

          <article className={styles.contactCard}>
            <h2 className={styles.contactCardTitle}>{contactCopy.wechatTitle}</h2>
            <p className={styles.contactLead}>{contactCopy.wechatSummary}</p>
            <div className={styles.recognitionThumb}>
              <MediaView src="/wechat_qrcode_echo.jpg" label="WeChat Official Account QR code">
                <img src="/wechat_qrcode_echo.jpg" alt="WeChat Official Account QR code" width="192" height="192" />
              </MediaView>
            </div>
            <p className={styles.contactLead}>{contactCopy.note}</p>
          </article>
        </section>
      </div>
    </main>
  );
}
