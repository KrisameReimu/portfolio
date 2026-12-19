# Home direction: Echo first

Status: implementation handoff, not a change to the deployed site. Read alongside [Design System](DESIGN.md), [Home Page Rules](page-rules/home.md), and [Tokens](TOKENS.md). This note refines the next homepage treatment; it does not replace the site-wide system or define a new publication workflow.

## What the whole page should say

This is a page about Echo, not a collection cover or a menu of unrelated disciplines. Let people answer two questions while scrolling: **Who is Echo? What is unusual about the way he works?** These are editorial prompts, not mandatory headings. Make the page answer with real work, not abstract branding.

## Page sequence

1. **Meet Echo.** Name first, then a short human line and an actual approved photograph or cover. First-draft intro (editable): 「我用文字想問題，用程式和影像把它做出來。」 Keep an English companion in the existing English shell; mark Chinese text language. “看作品” continues into the page and “關於我” uses About. Keep engineering directly findable in navigation.
2. **How the practices meet.** Use two or three short, sourced cues, not a résumé timeline. Public candidates: building learning systems at PolyU; translating project material into videos, posters and competition work; writing long-form pieces such as 《玻璃外的花》. Link to existing public evidence. Do not invent origins, dates, personal motives or chronology.
3. **Let one case connect the work.** Start with the existing [Multimedia Projects & Awards](https://www.chenchen-echo.com/projects/multimedia-projects-and-awards) dossier, where project and service-learning work is turned into narrative media. Feature one documented technical or educational example and how the multimedia made it understandable. Verify the specific link, contribution and allowed evidence; don’t conflate separate accomplishments or call an unvalidated pipeline finished.
4. **Give readers distinct paths.** Writing leads with a real approved cover, excerpt and canonical article link. Photography follows only if an approved series is ready. Engineering closes this sequence with a real case or Projects link and remains directly available above. Preserve the same mobile DOM order. No stock illustration as engineering proof or empty demo tab; put an interactive demo in the navigation only when it is real and ready.

## C2 across the whole homepage

**C2 is the selected visual system, not just an image treatment.** Warm paper, restrained ink, a clear editorial masthead, contact-sheet edges and deliberate pacing should run through the identity, origins, bridge case, and destinations. Give each section its own job and enough breathing room. Use real approved photography when available; the layout should work without it. No decorative film numbering, crowded first screen, repetitive feature cards, or generic résumé styling.

- **D1:** retain person-first hierarchy and clear actions, not the dark styling or engineering-first mock.
- **D2:** borrow just the tighter masthead and pacing where helpful.
- **C1:** a possible quieter treatment for inner Writing pages, not a competing homepage direction.

Concept boards are references, not approved production art. Keep originals, private discussion and design iterations in the private archive. Only explicitly approved, rights-cleared assets may enter the public snapshot. Do not embed third-party reference images.

## Desktop and mobile reference

The [C2 reference packet](reference/README.md) pairs a desktop and phone concept and records what to borrow or reject. It is design documentation only, not an implemented preview. The first public bridge case to prototype is the [PolyU GenAI SQL Learning Platform](https://www.chenchen-echo.com/projects/polyu-genai-sql-learning-platform): explain Submit → Feedback → Revise in ordinary language. Retain the existing Multimedia dossier as a secondary source; do not claim authorship of its linked demo media without verification.

## Public references: borrow one decision from each

- [Sofia Shcherbak’s portfolio](https://www.phsofia.com/) and [Emotion Agency’s design account in Communication Arts](https://www.commarts.com/webpicks/sofia-shcherbak-photographer): borrow an intentional crop and sequencing so a photo set reads as a short story. Do not copy the identity, images, navigation choreography, or any intro gate.
- [Rauno: Invisible Details of Interaction Design](https://rauno.me/craft/interaction-design): borrow timely, unmistakable acknowledgement of a deliberate click or focus. Do not make hover, sound, animation, or pointer precision necessary to reach content.
- [Bartosz Ciechanowski: Airfoil](https://ciechanow.ski/airfoil/): borrow the idea that visual interaction should explain the subject and live beside readable prose. Do not turn the homepage into a simulation or add an interactive widget merely to signal that Echo can code.

## Preview gate

- Build a real preview at desktop and 390px. In each, verify by viewing and clicking: Echo is the first landmark/H1, 看作品 leads to featured work with its unchanged canonical URL, 關於我 reaches the existing About page, and the direct engineering path resolves to an existing case. Confirm the full DOM sequence: identity, origins, linked bridge case, writing, approved photos if ready, then engineering. Ask a fresh reader after each viewport test who Echo is and what his technical and creative practices do together; don’t prompt with category labels. Verify title/cover crop, readable contrast and no horizontal overflow. Record actual viewport and observations, not mockup claims.
- No blocking loader, tap-to-enter gate, autoplay sound, scroll hijacking, or mandatory transition. If used at all, the cover motion is triggered by an explicit activation, can be skipped, and has a static reduced-motion equivalent. Native link/navigation stays available if JavaScript or the effect fails.
- Keyboard navigation and visible focus must make each action usable. Check contrast against the image at its worst crop; maintain ordinary link semantics and appropriate image text alternatives.
- Preserve static export, public routes, canonical metadata and RSS. Do not use a private draft or imply that a concept screen has shipped. Review a real local prototype before opening any publication change.
