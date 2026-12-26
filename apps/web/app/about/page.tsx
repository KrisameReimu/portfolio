import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import AboutPractice from "./AboutPractice";
import styles from "./editorial.module.scss";
import {getNowState} from "../../lib/content/site";
import {createMetadata} from "../../lib/metadata";
import {aboutCopy, siteMeta} from "../../lib/site";

export const metadata = createMetadata({
  title: "About",
  description:
    "About Echo Chen: AI systems, multimedia storytelling, writing, and current focus in Hong Kong.",
  path: "/about"
});

const pillarLinks = [
  {
    href: "/projects",
    cta: "Explore Work →",
    matchedTools: ["Next.js", "React", "TypeScript", "Python", "Flask", "Azure OpenAI"]
  },
  {
    href: "/writing",
    cta: "Read Writing →",
    matchedTools: ["Next.js", "TypeScript"]
  },
  {
    href: "/multimedia",
    cta: "Open Multimedia →",
    matchedTools: ["Next.js", "React", "Azure OpenAI"]
  }
] as const;

export default async function AboutPage() {
  const nowState = await getNowState();

  const pillars = aboutCopy.profileSignals.map((signal, index) => ({
    title: signal.title,
    body: signal.body,
    href: pillarLinks[index]?.href ?? "/projects",
    cta: pillarLinks[index]?.cta ?? "Explore →",
    matchedTools: [...(pillarLinks[index]?.matchedTools ?? [])]
  }));

  return (
    <main className={styles.author}>
      <header className={styles.authorOpening}>
        <div className={styles.authorOpeningGrid}>
          <figure className={styles.portraitFrame} data-reveal="hero-art">
            <img
              src="/content/visuals/assets/page-heroes/home-echo-chen-portrait.webp"
              alt="Illustrated portrait of Echo Chen wearing black-rimmed glasses"
              width={451}
              height={657}
              decoding="async"
            />
            <figcaption>Echo Chen ({siteMeta.ownerNameZh}) · Hong Kong</figcaption>
          </figure>
          <div className={styles.authorOpeningCopy} data-reveal="hero">
            <p className={styles.kicker}>About · Hong Kong</p>
            <h1>Technology, writing, and visual stories.</h1>
            <p className={styles.deck}>{aboutCopy.summary}</p>
            <div className={styles.quickLinks}>
              <Link href="/projects#recognition" className={styles.button}>Work &amp; Recognition →</Link>
              <Link href="/writing" className={styles.button}>Writing archive →</Link>
              <Link href="/contact" className={styles.button}>Contact →</Link>
            </div>
          </div>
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

        <AboutPractice pillars={pillars} tools={aboutCopy.tools} />

        <section className={styles.collageSection} data-reveal="section" aria-label="Studio collage">
          <figure className={styles.collagePlate}>
            <img
              src="/content/visuals/assets/page-heroes/about-me-profile-dossier-board.jpg"
              alt="Illustrated profile collage showing coding, photography, and storytelling"
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Illustrated studio collage · Engineering, photography, and storytelling</figcaption>
          </figure>
        </section>

        <section className={styles.section} id="now" data-reveal="section">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.kicker}>Now</p>
              <h2 className={styles.sectionTitle}>Current focus</h2>
            </div>
          </div>
          <div className={styles.nowGrid}>
            <article className={styles.nowCard}>
              <h3 className={styles.aboutCardTitle}>Doing now</h3>
              <p className={styles.aboutLead}>
                {nowState?.doing ||
                  "Building tools for learning and developing new essays and visual stories."}
              </p>
            </article>
            <article className={styles.nowCard}>
              <h3 className={styles.aboutCardTitle}>Working across disciplines</h3>
              <p className={styles.aboutLead}>
                {nowState?.blockers ||
                  "Bringing technical and creative work into the same practice."}
              </p>
            </article>
            <article className={styles.nowCard}>
              <h3 className={styles.aboutCardTitle}>Next</h3>
              <p className={styles.aboutLead}>
                {nowState?.nextActions ||
                  "Document learning workflows, keep writing, and develop the visual archive."}
              </p>
            </article>
          </div>
        </section>

        <section className={styles.recognitionBridge} id="recognition" data-reveal="section">
          <div>
            <p className={styles.kicker}>Milestones</p>
            <h2 className={styles.sectionTitle}>Recognition &amp; awards</h2>
            <p className={styles.sectionLead}>
              Verified awards, research publications, and competition milestones are maintained alongside project case studies.
            </p>
          </div>
          <Link href="/projects#recognition" className={styles.button}>
            View Work &amp; Recognition →
          </Link>
        </section>

        <section className={styles.section} data-reveal="section">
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
      </div>
    </main>
  );
}
