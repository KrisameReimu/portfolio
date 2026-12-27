# Echo Chen Personal Website — Design System

## Purpose

This document is the design constitution for Echo Chen's personal website.

It defines the site's long-term visual direction, page identity rules, and how external design references such as Refero should be used.

## Site Identity

The site represents Echo Chen as:

- AI/software engineer
- multimedia storyteller
- street photography creator
- gamer
- long-form writer
- Hong Kong-based creative technologist

The site should feel like:

- warm personal archive
- editorial notebook
- AI engineering portfolio
- Hong Kong visual diary
- creative technical workspace

The site should not feel like:

- generic SaaS landing page
- corporate résumé template
- dark-only developer dashboard
- overdecorated AI art gallery
- unrelated visual styles stitched together

## Current Visual Baseline

The warm illustrated editorial identity remains, but the next design direction is a contemporary authored studio, not a repeated scrapbook or generic résumé. The Dec 27 review of the local C2.6 candidate (`a2158a7`, not the production release) found visually disconnected sections despite passing mechanical viewport checks. [Issue #12](https://github.com/KrisameReimu/portfolio/issues/12) tracks the proposed C2.7 visual iteration and acceptance; generated UI boards are concept references, not implemented output or factual content.

Use one responsive layout rhythm (header, hero copy, studio index, section entrances and footer share intentional gutters/alignment), a [shared semantic palette](TOKENS.md), consistent type hierarchy and readable image crops. Full-bleed art may break the grid deliberately; the content must reconnect to it. Maintain a page-specific composition rather than imposing identical mastheads, cards, images or animations.

## Hero and Body Balance

Hero art, authored motion and interactive works are expressive layers. Preserve important subjects and text in responsive crops; the user should see meaningful content promptly, not only a large decorative cover.

Below the hero:

- reduce decorative density
- prefer structured editorial layouts
- use fewer large illustrations
- let content hierarchy carry the page
- avoid repeating scrapbook motifs too often

Hero sections may be visually rich. Body sections should be calmer.

## Core Direction

Primary visual direction:

- modern editorial studio with a warm paper-like identity
- paper-like background
- illustrated personal identity
- serif-led headings
- small technical metadata
- restrained decorative details

Secondary visual systems:

- gallery minimalism for Photos and Videos
- software-studio case-study layout for Projects
- component discipline for badges, cards, tabs, metrics, and technical metadata

## Reference Priority

Use design references by page role, not by copying a brand aesthetic.

1. Warm editorial archive: Home, Writing, About, Awards
2. Gallery minimalism: Photos, Videos, visual archive
3. Software studio: Projects and technical case studies
4. Component discipline: badges, metrics, timeline, tabs, buttons
5. Digital console: Lab and isolated experimental tools only

## Reference Policy

`docs/design/raw-references/` contains copied source material from Refero or other design systems for research only.

`docs/design/references/` contains curated, site-specific design rules extracted from those sources.

When implementing UI changes:

1. Follow this file first.
2. Follow `docs/design/TOKENS.md` for shared visual primitives.
3. Follow the relevant file in `docs/design/page-rules/`.
4. Use `docs/design/references/` for specific reference guidance.
5. Use `docs/design/raw-references/` only to inspect original details, not as implementation instructions.

Do not copy external layouts, brand assets, product names, proprietary compositions, or vendor-specific tokens directly.

## Global Visual Rules

### Background

Use warm ivory / paper-white backgrounds for the main editorial site.

Use stricter white or near-white canvases for gallery pages where images should dominate.

Use charcoal/slate for deliberate cinematic openings or isolated interactive works; transition coherently to paper. Avoid making the whole reading and browsing experience a dark console.

### Typography

Use serif display typography for major page titles and editorial sections.

Use clean sans-serif for navigation, UI labels, body interface text, and dense information areas.

Use mono typography for metadata, tags, dates, build labels, technical annotations, and code-adjacent content.

### Color

Keep the color system restrained:

- deep charcoal for primary text
- warm gray for secondary text
- muted brown, ink blue, or dark violet for accents
- thin warm gray for borders

Avoid random neon colors, strong gradients, and high-saturation UI accents.

### Cards

Cards should feel like paper objects or clean software panels:

- thin border
- low shadow
- moderate radius
- clear internal spacing
- limited decorative elements

### Motion

Use purposeful motion, not a collection of generic fade-in effects. Give Home a distinctive staged entrance (the local opposing-panel reveal is a useful starting point), allow subtle pausable ambient movement or user-controlled pointer previews where they improve discovery. Page identity may differ: film, photo, work and reading should not all animate identically. Keep ordinary UI feedback brief and accessible; never force visitors to play, scroll-hijack, wait for a spectacle or depend on hover alone. Preserve keyboard/touch navigation, reduced-motion alternatives and direct reading. Avoid unbounded animation and excessive gradients.

### Interactive storytelling and 3D

Treat original 3D objects, interactive illustrations, creative code and short films as authored works, not uniform site chrome. [Bruno Simon](https://bruno-simon.com/) inspires playful exploration and a strong sense of place; borrow that principle, not his driving-world navigation or assets. [Bartosz Ciechanowski](https://ciechanow.ski/mechanical-watch/) demonstrates interaction that explains; [Nicky Case](https://ncase.me/) keeps play/read/watch distinct; [Stripe Press](https://stripe.press/) links formats through editorial identity. An appropriate pilot is a window/inside–outside perspective inspired by *Flowers Beyond the Glass* (concept, not published interactive work), with a direct article link and accessible static interpretation. Later works may have their own mechanics and original models. Do not make every essay a 3D card.

Use the smallest implementation appropriate to each story. Ordinary pages stay fast and semantic; optional 3D loads in its own component when requested, with a poster/accessible equivalent and reduced motion when appropriate. Workbench owns experiments and source asset production; Portfolio owns the responsive presentation and reviewed public snapshot. Tools and upstream selection live in Workbench; do not duplicate a tool catalog here.

## Page Direction

### Home

Keep a memorable illustrated or authored hero as the brand anchor. Retain the compelling split opening as a design candidate; align the copy with the navigation and lower studio index instead of switching abruptly to a narrow centered page. Lower sections may use an editorial transition, previews and real works, with a coherent scale and clear next action.

Home should communicate:

- who Echo is
- selected writing
- selected projects
- photography / multimedia
- awards / credentials
- contact path

### Writing

Use editorial archive style.

Prioritize:

- readability
- chronology
- year-only archive organization; no speculative collection taxonomy
- clean article metadata
- strong Chinese long-form reading experience

Do not over-cardify article lists.

### Multimedia

Use Multimedia as the umbrella for visual output.

It should connect:

- Photos
- Videos
- AI Visuals and original interactive/3D works
- Process / behind-the-scenes

Use a gallery or exhibition-led structure with real work and meaningful optional interaction, not decorative generated substitutes for missing photographs or videos.

The page should explain the archive logic first, then route users into each medium.

Do not merge every medium into one undifferentiated feed.

### Photos

Use gallery-first layout.

Prioritize:

- large images
- consistent ratios
- location / date / device metadata
- minimal captions
- quiet UI chrome

Avoid heavy scrapbook decoration here.

### Videos

Use cinematic visual cards.

Prioritize:

- strong preview frame
- title
- date
- location
- tool / device
- short description

### Projects

Use software-studio / case-study layout.

Each project should show:

- role
- problem
- what was built
- tech stack
- outcome / metric
- link / demo / repo if available

Projects should prove technical credibility, not just look decorative.

### Awards / Recognition

Present recognition within Work, with factual individual/team attribution. Use a concise credential archive style.

Show:

- award name
- date
- institution
- context
- evidence if available

### About

Connect the human identity and technical identity.

Keep it concise, specific, and authored; integrate the contact section and preserve the legacy URL.

### Lab

Use experimental styling only where the interaction model justifies it.

Lab may use darker, console-like aesthetics, but it must not leak into Writing, Photos, About, or the main Home system.
