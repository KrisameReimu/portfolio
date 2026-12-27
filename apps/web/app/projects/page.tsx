import MediaView from "../../components/MediaView";
import JsonLd from "../../components/JsonLd";
import styles from "./editorial.module.scss";
import WorkDossier, {type WorkDossierItem} from "./WorkDossier";
import {getAllProjects} from "../../lib/content/projects";
import {createMetadata} from "../../lib/metadata";
import {recognitionMilestones} from "../../lib/site";
import {createItemListJsonLd} from "../../lib/structured-data";

export const metadata = createMetadata({
  title: "Work & Recognition",
  description:
    "Selected engineering, multimedia work, and verified recognition from Echo Chen.",
  path: "/projects"
});

export default async function ProjectsIndexPage() {
  const projects = await getAllProjects();

  const dossierItems: WorkDossierItem[] = projects.map(project => ({
    slug: project.slug,
    title: project.title,
    role: project.role,
    timeline: project.timeline,
    status: project.status,
    summary: project.summary,
    overview: project.overview,
    highlights: project.highlights,
    flowSteps: project.flowGroups[0]?.steps ?? [],
    cover: project.assets.cover,
    coverAlt: project.assets.coverAlt,
    coverCaption: project.assets.coverCaption
  }));

  return (
    <main className={styles.index}>
      <header className={styles.ledgerMast}>
        <div className={styles.ledgerMastInner}>
          <div data-reveal="hero">
            <p className={styles.kicker}>
              Work &amp; Recognition · {String(projects.length).padStart(2, "0")} Case Studies ·{" "}
              {String(recognitionMilestones.length).padStart(2, "0")} Milestones
            </p>
            <h1>Selected work</h1>
            <p className={styles.deck}>
              Learning systems and multimedia projects, from the initial problem to the work I contributed.
            </p>
            <nav aria-label="Work sections" className={styles.sectionLinks}>
              <a href="#cases">Case studies ↓</a>
              <a href="#recognition">Recognition &amp; awards ↓</a>
            </nav>
          </div>
          <figure className={styles.blueprintPlate} data-reveal="hero-art" data-hero-motion="work">
            <MediaView src="/content/visuals/assets/page-heroes/projects-system-overview-dossier.jpg" label="Illustrated systems overview for the Work section">
              <img
                src="/content/visuals/assets/page-heroes/projects-system-overview-dossier.jpg"
                alt="Illustrated systems overview for the Work section"
                width={1672}
                height={941}
                decoding="async"
              />
            </MediaView>
            <figcaption>Systems overview · Illustrated plate</figcaption>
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
                name: "Work & Recognition",
                description: "Selected engineering projects and verified recognition by Echo Chen",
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

        <section id="cases" className={styles.section} data-reveal="section" aria-label="Selected projects">
          <WorkDossier projects={dossierItems} />
        </section>

        <section
          className={styles.recognitionSection}
          id="recognition"
          data-reveal="section"
          aria-labelledby="recognition-heading"
        >
          <div className={styles.recognitionHeader}>
            <div>
              <p className={styles.kicker}>Verified milestones</p>
              <h2 id="recognition-heading" className={styles.recognitionHeading}>
                Recognition &amp; awards
              </h2>
              <p className={styles.sectionLead}>
                Selected writing, research, education, and multimedia recognition with individual and team attribution.
              </p>
            </div>
          </div>

          <ul className={styles.recognitionList}>
            {recognitionMilestones.map(item => (
              <li id={item.id} key={`${item.year}-${item.title}`} className={styles.recognitionRow}>
                <time className={styles.recognitionYear}>{item.year}</time>
                <div className={styles.recognitionMain}>
                  <div className={styles.recognitionTitleRow}>
                    <h3>
                      {item.href ? (
                        <a href={item.href}>{item.title}</a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <span className={styles.attributionBadge}>{item.attribution}</span>
                  </div>
                  <p className={styles.sectionLead}>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
