import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import styles from "./editorial.module.scss";
import {getAllProjects} from "../../lib/content/projects";
import {createMetadata} from "../../lib/metadata";
import {createItemListJsonLd} from "../../lib/structured-data";

export const metadata = createMetadata({
  title: "Work",
  description:
    "Selected engineering and multimedia work, with context, implementation, and outcomes.",
  path: "/projects"
});

export default async function ProjectsIndexPage() {
  const projects = await getAllProjects();

  return (
    <main className={styles.index}>
      <header className={styles.masthead}>
        <div className={styles.mastheadGrid}>
          <div>
            <p className={styles.kicker}>Work</p>
            <h1>Selected work</h1>
            <p className={styles.deck}>
              Projects in educational technology and multimedia, from the questions they address to the work and results behind them.
            </p>
          </div>
          <figure className={styles.heroArt}>
            <img
              src="/content/visuals/assets/page-heroes/projects-system-overview-dossier.jpg"
              alt="Illustrated systems overview for the Work section"
              width={1672}
              height={941}
              decoding="async"
            />
            <figcaption>Illustrated systems overview</figcaption>
          </figure>
        </div>
      </header>
      <div className={styles.paper}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                name: "Projects",
                description: "Selected engineering projects by Echo Chen",
                url: "https://www.chenchen-echo.com/projects"
              },
              createItemListJsonLd(
                "Selected work",
                projects.map(project => ({
                  name: project.title,
                  path: `/projects/${project.slug}`,
                  description: project.summary
                }))
              )
            ]
          }}
        />

        <section className={styles.section}>
          <div className={styles.projectGrid}>
            {projects.map((project, index) => (
              <article key={project.slug} className={styles.projectCard}>
                <p className={styles.eyebrow}><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / </span>{project.timeline}</p>
                <h2 className={styles.projectCardTitle}>{project.title}</h2>
                <p className={styles.sectionLead}>{project.summary}</p>
                <div className={styles.projectMeta}>
                  <span>{project.role}</span>
                  <span>{project.status}</span>
                </div>
                <p>
                  <Link href={`/projects/${project.slug}`} className={styles.projectLink} aria-label={`View project: ${project.title}`}>
                    View project
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
