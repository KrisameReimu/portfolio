# Echo Chen Personal Website

Source for [chenchen-echo.com](https://www.chenchen-echo.com/).

This repository is a long-term portfolio, publishing system, and personal IP surface. It is intentionally multi-modal: writing, photography, video, projects, and evolving experimental pages live in one codebase, but each page should keep its own identity.

The canonical app is now `apps/web`, a static-first Next.js site. The old CRA surface is no longer the operational entrypoint.

## Connected media-production repository

The existing **[AI-Multimedia](https://github.com/KrisameReimu/AI-Multimedia)** repository (private) owns editorial production, media editing, and the Google Drive → Make → WeChat-draft workflow. **This portfolio repository is the public publishing and multimedia display layer**, not the Google Docs authoring Master. Google Drive's Echo Writing Archive is the sole editable source of literary originals; website Markdown/JSON is a **reviewed, public build snapshot**. Do not automatically synchronize private Drive content or push unreviewed drafts to Vercel.

See [Writing publishing contract](docs/product/WRITING_CONTENT_WORKFLOW.md) and the companion [cross-repository plan](https://github.com/KrisameReimu/AI-Multimedia/blob/main/docs/portfolio-integration-plan.md). The plan is proposed; a fully automated Drive→portfolio handoff does **not yet** exist.

## Start Here

- Repo intent and structural direction: [`PROJECT.md`](./PROJECT.md)
- AI collaboration rules: [`AGENTS.md`](./AGENTS.md)
- Homepage design: [C2 editorial implementation handoff](./docs/design/home-editorial-direction.md)
- Active operational docs: [`docs/`](./docs)
- Archived historical reports: [`docs/archive/`](./docs/archive)

## Environment

- Node.js: `22.x`
- Version manager: `nvm use`
- Package manager: `npm`
- Clean install: `npm ci`
- Local dev: `npm run dev`
- Export preview: `npm run preview`
- Full verification: `npm run verify`

All root scripts proxy to `apps/web`, so you should work from the repository root unless you have a specific reason not to.

If you install [Volta](https://volta.sh/), the repository will auto-pin `Node 22.22.2` and `npm 10.9.7` from `package.json`, so you do not need to run `nvm use` manually each time. Without Volta, keep using `.nvmrc` via `nvm use`.

## Main Commands

```bash
nvm use
npm install
npm run dev
```

Build for deployment:

```bash
npm run build
```

Preview the exported static site locally:

```bash
npm run preview
```

Static export output:

```bash
apps/web/out
```

## Core Workflows

### Content

- **Reviewed article release handoff:** [Guide](docs/product/WRITING_RELEASE_HANDOFF.md) — `node scripts/import-writing-handoff.js --input /private/portfolio-handoff.json` previews an author-approved AI-Multimedia release; append `--apply` only for explicit local changes followed by a reviewed content PR. No automatic publishing or Drive runtime integration.

- Article index: `apps/web/public/content/index.json`
- Article body: `apps/web/public/content/articles/<id>.zh.md`
- Optional English article: `apps/web/public/content/articles/<id>.en.md`
- Validate content: `npm run content:validate`
- Create article scaffold:

```bash
npm run new:article -- --id your-article-id --title-zh "中文标题" --date 2026-02-06 --category reflection --tags "标签1,标签2" --excerpt-zh "摘要"
```

- Optional English scaffold flags:

```bash
--create-en true --title-en "English Title"
```

### Multimedia

- Photos index: `apps/web/public/content/photos.json`
- Videos index: `apps/web/public/content/videos.json`
- Legacy game-project index: `apps/web/public/content/projects.json`
- Project dossier index: `apps/web/public/content/projects/index.json`
- Project dossier detail: `apps/web/public/content/projects/<slug>.json`

- Create photo:

```bash
npm run new:photo -- --id photo-id --title-zh "标题" --date 2026-02-06 --category urban --url "https://img.chenchen-echo.com/path.jpg" --thumbnail "https://img.chenchen-echo.com/path-thumb.jpg"
```

- Create video:

```bash
npm run new:video -- --id video-id --title-zh "标题" --date 2026-02-06 --category documentary --thumbnail "https://img.chenchen-echo.com/cover.jpg" --platform youtube --video-id "YOUTUBE_ID"
```

- Create project:

```bash
npm run new:project -- --id project-id --title-zh "项目标题" --status in-development --cover "https://img.chenchen-echo.com/project-cover.jpg" --tech "Unity,C#,Node.js"
```

## Documentation Policy

- Keep the repository root minimal.
- Only stable, repo-wide entry documents belong at the top level.
- Put active guides under `docs/`.
- Put historical reports and one-off implementation summaries under `docs/archive/`.

## Source Structure

- `apps/web/app/`: App Router routes and route-level composition
- `apps/web/components/`: reusable UI building blocks
- `apps/web/lib/`: content loading, metadata, and shared presentation helpers
- `apps/web/public/`: canonical published content and public site assets
- `apps/web/scripts/`: web build generators
- `scripts/`: workspace-level validation and content-authoring tooling

## Deployment Model

- Development uses the Next.js dev server via `npm run dev`.
- Production runs as a native **Next.js** Vercel project with `apps/web` as its Root Directory. Keep Vercel's Framework Preset set to Next.js and leave Output Directory at its framework default; `output: "export"` writes the static artifacts to `apps/web/out` during the build.
- `npm run start` is now just an alias of `npm run preview` for local exported-site preview, not a Node production server.

## Localization Workflow

- Final target: bilingual site experience
- Development default: single-language copy while the page is still evolving
- Add the second language after content, layout, and structure have mostly stabilized

## Hosting Direction

- Images: Cloudflare R2 custom domain
- Videos: YouTube metadata only in `apps/web/public/content/videos.json`
- Original media: keep in cloud storage, not in the app repo

## Community Backend

- Setup guide: `docs/CLOUDFLARE_D1_COMMUNITY_SETUP.md`
- Worker template: `cloudflare/community-api/`
