import Image from "next/image";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import {getAllPhotos, getAllVideos} from "../lib/content/media";
import {getAllProjects} from "../lib/content/projects";
import {getAllWritingPosts} from "../lib/content/writing";
import {createMetadata} from "../lib/metadata";
import {siteMeta} from "../lib/site";
import {createItemListJsonLd} from "../lib/structured-data";
import {formatDate} from "../lib/utils";
import HomeHeroInteractive from "./HomeHeroInteractive";
import HomeStudioStage, {type StudioItem} from "./HomeStudioStage";
import styles from "./home-editorial.module.scss";

const intro =
  "I build tools for learning, and use writing and visual stories to make sense of the world.";
const leadEssaySlug = "flowers-beyond-the-glass";
const companionSlug = "never-let-me-go-in-a-copyable-future";

const flow = [
  {name: "Submit", path: "M12 16V3m-5 5 5-5 5 5M4 13v7h16v-7"},
  {name: "Feedback", path: "M4 4h16v12H9l-5 4V4Z"},
  {name: "Revise", path: "m4 16 12-12 4 4L8 20H4v-4Zm9-9 4 4"},
];

const milestones = [
  {year: "2024", title: "Sasagawa Cup", note: "Second Prize (individual)", href: "https://www.lib.polyu.edu.hk/publications/2025/01/japan_writing_contest/"},
  {year: "2025", title: "WAIE", note: "First-author paper", href: "https://doi.org/10.1109/WAIE67422.2025.11381214"},
  {year: "2026", title: "QS Reimagine Education", note: "Team shortlist", href: "https://qsrea.evessiocloud.com/Reimagine2026/en/page/innovations-directory-2026"},
];
const portraitPath =
  "/content/visuals/assets/page-heroes/home-echo-chen-portrait.webp";

export const metadata = createMetadata({
  title: "Learning tools, writing, and visual stories in Hong Kong",
  description: intro,
  path: "/"
});

export default async function HomePage() {
  const [posts, projects, photos, videos] = await Promise.all([
    getAllWritingPosts(),
    getAllProjects(),
    getAllPhotos(),
    getAllVideos()
  ]);
  const featuredVideo = videos.find(video => video.id === "bridge-the-digital-divide");
  const leadEssay = posts.find(post => post.slug === leadEssaySlug);
  const featuredPosts = [leadEssaySlug, companionSlug].flatMap(slug =>
    posts.filter(post => post.slug === slug)
  );

  const studioItems: StudioItem[] = [
    ...featuredPosts.map(post => ({
      id: `writing-${post.slug}`,
      category: "writing" as const,
      categoryLabel: "Essay",
      meta: formatDate(post.date),
      title: `《${post.title}》`,
      lang: post.language,
      summary: post.summary,
      href: `/writing/${post.slug}`,
      cta: "Read essay",
      image: post.cover,
      imageMode: "contain" as const
    })),
    ...projects.map(project => ({
      id: `work-${project.slug}`,
      category: "work" as const,
      categoryLabel: "Case study",
      meta: project.timeline,
      title: project.title,
      summary: project.summary,
      href: `/projects/${project.slug}`,
      cta: "Explore case study",
      image: project.assets.cover,
      imageMode: project.assets.cover?.startsWith("/")
        ? ("contain" as const)
        : ("cover" as const),
      workflowSteps: !project.assets.cover
        ? project.flowGroups[0]?.steps.slice(0, 6)
        : undefined
    })),
    ...videos.map(video => ({
      id: `media-${video.id}`,
      category: "media" as const,
      categoryLabel: "Film & video",
      meta: formatDate(video.date),
      title: video.title,
      summary: video.description || "Documentary and visual storytelling work.",
      href: video.embedUrl || "/multimedia/videos",
      cta: "Watch video",
      image: video.thumbnail,
      imageMode: "cover" as const,
      external: Boolean(video.embedUrl)
    }))
  ];

  return (
    <main className={styles.home}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: siteMeta.siteName,
              url: siteMeta.siteUrl,
              description: siteMeta.defaultDescription
            },
            {
              "@type": "Person",
              name: siteMeta.ownerName,
              alternateName: siteMeta.ownerNameZh,
              url: siteMeta.siteUrl + "/about",
              sameAs: [
                siteMeta.externalLinks.github,
                siteMeta.externalLinks.linkedin,
                siteMeta.externalLinks.youtube,
                siteMeta.externalLinks.instagram,
                siteMeta.externalLinks.threads
              ],
              jobTitle: "Creative technologist and writer"
            },
            {
              "@type": "WebPage",
              name: "Home",
              description: intro,
              url: siteMeta.siteUrl
            },
            createItemListJsonLd(
              "Selected essays",
              featuredPosts.map(post => ({
                name: post.title,
                path: "/writing/" + post.slug,
                description: post.summary
              }))
            )
          ]
        }}
      />

      <HomeHeroInteractive
        intro={intro}
        leadEssayHref={leadEssay ? "/writing/" + leadEssay.slug : "/writing"}
        leadEssayLabel={leadEssay ? "Read my latest essay" : "Explore writing"}
        leadEssayTitle={leadEssay?.title}
        portraitPath={portraitPath}
      />

      <HomeStudioStage items={studioItems} />

      <section className={styles.work} aria-labelledby="work-title" data-reveal="section">
        <div className={styles.band}>
          <header><h2 id="work-title">Where these interests meet</h2></header>
          <div>
            <h3><span className={styles.index}>01 /</span> PolyU AI-supported database learning</h3>
            <ol className={styles.flow} aria-label="Learning workflow">
              {flow.map(({name, path}) => (
                <li key={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>{name}</li>
              ))}
            </ol>
          </div>
          <div className={styles.workCopy}>
            <p>A learning system at PolyU that uses AI to support database practice and iterative improvement.</p>
            <Link href="/projects/polyu-genai-sql-learning-platform">Explore the case →</Link>
          </div>
        </div>
      </section>

      {featuredVideo && (
        <section className={styles.screening} aria-labelledby="film-title" data-reveal="section">
          <div className={styles.band}>
            <header><h2 id="film-title">Selected multimedia</h2><Link href="/multimedia">Multimedia archive →</Link></header>
            <h3>{featuredVideo.title}</h3>
            <Link className={styles.film} href={featuredVideo.embedUrl ?? "/multimedia/videos"} aria-label={"Watch " + featuredVideo.title}>
              <span
                className={styles.filmFrame}
                aria-hidden="true"
                style={featuredVideo.thumbnail ? {backgroundImage: `url("${featuredVideo.thumbnail}")`} : undefined}
              >
                <span className={styles.play}>▶</span>
              </span>
              <span>Watch →</span>
            </Link>
          </div>
        </section>
      )}

      <section className={styles.recognition} aria-labelledby="recognition-title" data-reveal="section">
        <div className={styles.band}>
          <header><h2 id="recognition-title">Selected milestones</h2><Link href="/projects#recognition">Work &amp; recognition →</Link></header>
          <ul>
            {milestones.map(({year, title, note, href}) => (
              <li key={year}><time dateTime={year}>{year}</time><div><a href={href}>{title}</a><p>{note}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.archive} aria-labelledby="studio-paths-title" data-reveal="section">
        <div className={styles.band}>
          <header>
            <h2 id="studio-paths-title">Continue exploring</h2>
            <p className={styles.excerpt}>
              {photos.length > 0
                ? `${photos.length} published photographs and the full archive.`
                : "Essays, engineering dossiers, and films from Hong Kong."}
            </p>
          </header>
          <nav aria-label="More about Echo">
            <Link href="/writing">All {posts.length} essays →</Link>
            <Link href="/multimedia">Multimedia →</Link>
            <Link href="/multimedia/photos">Photo archive →</Link>
            <Link href="/about">About Echo →</Link>
            <Link href="/contact">Contact →</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
