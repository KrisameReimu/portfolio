"use client";

import Link from "next/link";
import {useState} from "react";
import styles from "./editorial.module.scss";

export type WorkDossierItem = {
  slug: string;
  title: string;
  role: string;
  timeline: string;
  status: string;
  summary: string;
  overview: Array<{label: string; value: string}>;
  highlights: string[];
  flowSteps: string[];
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
};

type TabKey = "overview" | "workflow" | "highlights";

function DossierCard({
  project,
  index
}: {
  project: WorkDossierItem;
  index: number;
}) {
  const [tab, setTab] = useState<TabKey>("overview");
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <article className={styles.projectCard}>
      <div className={styles.projectMediaCol}>
        <Link
          href={`/projects/${project.slug}`}
          className={styles.projectThumbLink}
          aria-label={`Open case study: ${project.title}`}
        >
          {project.cover ? (
            <div className={styles.projectThumbFrame}>
              <img
                src={project.cover}
                alt={project.coverAlt || project.title}
                loading="lazy"
                decoding="async"
                className={
                  project.cover.startsWith("/")
                    ? styles.thumbContain
                    : styles.thumbCover
                }
              />
            </div>
          ) : (
            <div className={styles.workflowDiagram} aria-hidden="true">
              <span className={styles.workflowLabel}>Student workflow</span>
              <ol className={styles.workflowSteps}>
                {project.flowSteps.slice(0, 6).map((step, stepIdx) => (
                  <li
                    key={step}
                    className={
                      stepIdx === activeStep ? styles.workflowStepActive : undefined
                    }
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <span className={styles.thumbCaption}>
            {project.coverCaption || "Student workflow diagram"}
          </span>
        </Link>
      </div>

      <div className={styles.projectBody}>
        <div className={styles.projectTopMeta}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")} / </span>
            {project.timeline}
          </p>
          <span className={styles.projectStatusTag}>{project.status}</span>
        </div>

        <h2 className={styles.projectCardTitle}>
          <Link href={`/projects/${project.slug}`} className={styles.projectTitleLink}>
            {project.title}
          </Link>
        </h2>
        <p className={styles.projectRoleLine}>{project.role}</p>

        <div className={styles.dossierTabs} role="group" aria-label={`${project.title} preview tabs`}>
          {(
            [
              {key: "overview", label: "Overview"},
              {key: "workflow", label: "Workflow"},
              {key: "highlights", label: "Highlights"}
            ] as const
          ).map(({key, label}) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              className={tab === key ? styles.dossierTabActive : styles.dossierTab}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div key={tab} data-switch className={styles.dossierPanel} aria-live="polite">
          {tab === "overview" && (
            <div className={styles.overviewStack}>
              <p className={styles.sectionLead}>{project.summary}</p>
              {project.overview.length > 0 && (
                <dl className={styles.evidenceList}>
                  {project.overview.slice(0, 2).map(entry => (
                    <div key={entry.label} className={styles.evidenceRow}>
                      <dt>{entry.label}</dt>
                      <dd>{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}
          {tab === "workflow" && (
            <div className={styles.workflowPanel}>
              <p className={styles.workflowActiveReadout} aria-live="polite">
                Step {activeStep + 1} of {Math.min(project.flowSteps.length, 6)}:{" "}
                <strong>{project.flowSteps[activeStep] || ""}</strong>
              </p>
              <ol className={styles.interactiveStepList}>
                {project.flowSteps.slice(0, 6).map((step, stepIdx) => (
                  <li key={step}>
                    <button
                      type="button"
                      className={
                        stepIdx === activeStep
                          ? styles.stepChipActive
                          : styles.stepChip
                      }
                      aria-pressed={stepIdx === activeStep}
                      onMouseEnter={() => setActiveStep(stepIdx)}
                      onFocus={() => setActiveStep(stepIdx)}
                      onClick={() => setActiveStep(stepIdx)}
                    >
                      <span>{stepIdx + 1}.</span> {step}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {tab === "highlights" && (
            <ul className={styles.highlightList}>
              {project.highlights.slice(0, 3).map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        <p className={styles.projectActionRow}>
          <Link
            href={`/projects/${project.slug}`}
            className={styles.projectLink}
            aria-label={`View full case study: ${project.title}`}
          >
            Read full case study →
          </Link>
        </p>
      </div>
    </article>
  );
}

export default function WorkDossier({projects}: {projects: WorkDossierItem[]}) {
  return (
    <div className={styles.projectGrid}>
      {projects.map((project, index) => (
        <DossierCard key={project.slug} project={project} index={index} />
      ))}
    </div>
  );
}
