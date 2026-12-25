# C2 home · desktop and mobile visual reference

[Open the side-by-side concept board](c2-home-desktop-mobile-concept.png) (1024 × 1536 PNG, 2.7 MB). Generated with OpenAI ImageGen on 2026-12-16; design-only mockup, not a site screenshot or production artwork. Decorative landscape, portrait-space and photo frames are generated placeholders, not photos of Echo or third-party work. The actual site must use HTML text, not image lettering; correct mockup typos and do not copy its accents verbatim.

## Second pass: concepts using Echo’s repo artwork

Both boards are 1024 × 1536 generated desktop/mobile **references**, not a working website or permission to ship these as flattened UI. The original approved artwork, excerpts and titles stay separate from any mock lettering.

| Board | Keep | Correct before implementation |
| --- | --- | --- |
| [A · Open Canvas](c2-a-open-canvas.png) | Warm-paper editorial rhythm, illustrated portrait and generous space; on mobile identity and the main action precede the illustration. | Make the hero action 看作品 rather than a second 閱讀全文. Crop the collage more simply on mobile. |
| [B · Ink-green Contact Sheet](c2-b-contact-sheet.png) | Ink-green frame, Hong Kong harbour colour and a single photographic-film edge; more personal visual signature on desktop. | On mobile move the title and works link before the large artwork. Reduce repeated amber buttons and keep the paper sections readable. |

**Implementation preference:** use B's desktop framing, A's mobile order and the approved site tagline 「我用文字想問題，用程式和影像把它做出來。」. Keep that text real HTML. Use 看作品 on the homepage and 閱讀全文 only on the article. On mobile show a clear three-step 作答 → 回饋 → 修訂 link to the engineering dossier, not the full eleven-step diagram shrunk to unreadable size.

**Original sources in this repo (used as image references):** [Echo's signature home illustration](../../../apps/web/public/content/visuals/assets/page-heroes/home-echo-chen-ai-multimedia-storytelling.jpg), [Open Canvas source](../../../apps/web/public/content/visuals/assets/page-heroes/home-open-canvas-reference-source.png), [《玻璃外的花》 cover](../../../apps/web/public/content/writing/flowers-beyond-the-glass/cover.webp), and [public SQL student workflow](../../../apps/web/public/content/projects/assets/polyu-genai-sql/core-student-learning-workflow.png). Use these original files, not redrawn mock diagrams or generated lettering, in the implementation. No personal photographs or third-party reference images were imported.

## What survived the GPT × Gemini comparison

- **Whole page, not only a hero:** Echo’s name and one human statement are the first readable landmarks, followed by a real piece of writing and one concrete engineering story. The image can support the hierarchy, not replace it.
- **C2 palette and rhythm:** an ink-green opening, warm paper body and just one amber accent at a time. Contact-print crop marks may frame real photographs; do not use repeated faux film labels or a generic card grid. Reserve photography for a series Echo has approved.
- **Production content, not the mock copy:** use the existing approved [《玻璃外的花》](/writing/flowers-beyond-the-glass) cover where already public and [PolyU GenAI SQL Learning Platform](/projects/polyu-genai-sql-learning-platform) for Submit → Feedback → Revise. Do not reuse a synthetic rainy scene as both hero and article cover. Keep raw work data, provider details and unverified attribution out.
- **390 px:** show name, short introduction, and 看作品 without requiring a tap or another scroll; use distinct links for the article, About and engineering case. Keep the same story order and natural vertical scroll. The board is not functional or accessibility evidence.
- **Motion:** keep the page readable before any animation. Choose at most one authored transition, such as a cover crop following an explicit link activation, with a short timing and a motion-off equivalent; keep ordinary links and focus visible regardless of animation.

## References and limits

| Reference | Borrow | Leave out |
| --- | --- | --- |
| [Sofia Shcherbak](https://www.phsofia.com/) | Approachable photographic pacing and a deliberate crop | Intro gate, photographer's imagery and identity |
| [Rauno Freiberg](https://rauno.me/craft/interaction-design) | Immediate visual feedback for activation and focus | Looking like a component demo or relying on hover |
| [Bartosz Ciechanowski: Airfoil](https://ciechanow.ski/airfoil/) | Guide the eye before inviting interaction | A simulation on the homepage merely to show engineering skill |
| [Frank Chimero](https://frankchimero.com/) | Put the author name and easy-to-find work before a list of projects | Dense tiny type or splitting Echo into separate sites |
| [Robin Sloan](https://www.robinsloan.com/) | Be a writer first and let readers opt into experiments | Treat the newsletter or prototype as a prerequisite for the first reading |
| [Hamish McAndrew](https://www.hamish-mcandrew.com/) | Consistent small labels for different kinds of work | Recreating a long CV or exhibition directory |

The references are links for study; no third-party code, photography, brand, or fonts are bundled here. Gemini's separate concept was reviewed for page rhythm, not copied into this file. Its undersized name and repeated placeholder art informed the exclusions above.
