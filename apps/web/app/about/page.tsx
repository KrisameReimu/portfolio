import JsonLd from "../../components/JsonLd";
import styles from "./editorial.module.scss";
import {getNowState} from "../../lib/content/site";
import {createMetadata} from "../../lib/metadata";
import {aboutCopy, siteMeta} from "../../lib/site";

export const metadata = createMetadata({
  title: "About",
  description:
    "About Echo Chen: AI systems, multimedia storytelling, writing, recognition, and current focus.",
  path: "/about"
});

export default async function AboutPage() {
  const nowState = await getNowState();

  return (
    <main className={styles.author}>
      <header className={styles.masthead}>
        <div className={styles.mastheadGrid}>
          <div>
            <p className={styles.kicker}>About</p>
            <h1>Technology, writing, and visual stories.</h1>
            <p className={styles.deck}>{aboutCopy.summary}</p>
          </div>
          <figure className={styles.heroArt}>
            <img
              src="/content/visuals/assets/page-heroes/about-me-profile-dossier-board.jpg"
              alt="Illustrated profile collage showing coding, photography, and storytelling"
              width={1672}
              height={941}
              decoding="async"
            />
            <figcaption>Illustrated profile collage</figcaption>
          </figure>
        </div>
      </header>
      <div className={styles.paper}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: siteMeta.ownerName,
            alternateName: siteMeta.ownerNameZh,
            url: `${siteMeta.siteUrl}/about`,
            jobTitle: "AI developer, multimedia storyteller, writer",
            sameAs: [
              siteMeta.externalLinks.github,
              siteMeta.externalLinks.linkedin,
              siteMeta.externalLinks.youtube,
              siteMeta.externalLinks.instagram,
              siteMeta.externalLinks.threads
            ]
          }}
        />

        <section className={styles.aboutGrid}>
          {aboutCopy.profileSignals.map(signal => (
            <article key={signal.title} className={styles.aboutCard}>
              <h2 className={styles.aboutCardTitle}>{signal.title}</h2>
              <p className={styles.aboutLead}>{signal.body}</p>
            </article>
          ))}
        </section>

        <section className={styles.section} id="recognition">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Selected recognition</h2>
              <p className={styles.sectionLead}>
                Writing, education, and multimedia milestones.
              </p>
            </div>
          </div>
          <div className={styles.recognitionGrid}>
            {aboutCopy.recognition.map(item => (
              <article key={item} className={styles.recognitionCard}>
                <p className={styles.recognitionTitle}>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="now">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Current focus</h2>
            </div>
          </div>
          <div className={styles.aboutGrid}>
            <article className={styles.aboutCard}>
              <h3 className={styles.aboutCardTitle}>Doing now</h3>
              <p className={styles.aboutLead}>
                {nowState?.doing ||
                  "Building tools for learning and developing new essays and visual stories."}
              </p>
            </article>
            <article className={styles.aboutCard}>
              <h3 className={styles.aboutCardTitle}>Working across disciplines</h3>
              <p className={styles.aboutLead}>
                {nowState?.blockers ||
                  "Bringing technical and creative work into the same practice."}
              </p>
            </article>
            <article className={styles.aboutCard}>
              <h3 className={styles.aboutCardTitle}>Next</h3>
              <p className={styles.aboutLead}>
                {nowState?.nextActions ||
                  "Document learning workflows, keep writing, and develop the visual archive."}
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Author links</h2>
              <p className={styles.sectionLead}>
                Find my work and writing elsewhere.
              </p>
            </div>
          </div>
          <div className={styles.authorLinks}>
            <a href={siteMeta.externalLinks.github} className={styles.button}>
              GitHub
            </a>
            <a href={siteMeta.externalLinks.linkedin} className={styles.button}>
              LinkedIn
            </a>
            <a href={siteMeta.externalLinks.youtube} className={styles.button}>
              YouTube
            </a>
            <a href={siteMeta.externalLinks.instagram} className={styles.button}>Instagram</a>
            <a href={siteMeta.externalLinks.threads} className={styles.button}>Threads</a>
            <a
              href={`mailto:${siteMeta.externalLinks.email}`}
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Email
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Tools / setup</h2>
            </div>
          </div>
          <div className={styles.archiveGrid}>
            {aboutCopy.tools.map(tool => (
              <article key={tool} className={styles.archiveCard}>
                <p className={styles.cardTitle}>{tool}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
