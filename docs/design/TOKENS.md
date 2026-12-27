# Design Tokens

## Principle

Use semantic tokens instead of one-off colors.

The site should keep a warm editorial identity while supporting clean software-style project sections and minimal gallery pages.

## Required Color Roles

- `--bg`
- `--bg-soft`
- `--surface`
- `--surface-raised`
- `--text`
- `--text-muted`
- `--text-faint`
- `--border`
- `--border-strong`
- `--accent`
- `--accent-soft`
- `--accent-ink`

## Palette Direction

The Dec 27 cross-reviewed C2.7 **candidate** uses these shared anchor roles (not a claim that CSS is already updated):

- `--bg`: warm paper `#F7F6F1`
- `--bg-soft`: secondary sand `#EFECE4`
- surface / raised surface: paper or white where content warrants it
- `--text`: charcoal-slate `#202832`; also the deliberate dark hero surface with appropriate contrasting text
- `--accent`: muted slate blue `#365269`
- secondary text and borders: restrained warm/slate neutrals with sufficient rendered contrast

Select final secondary roles with the actual design, not automatic color mixing. Share content gutters and baseline type/spacing through tokens; vary page compositions (image scale, column rhythm, density). Validate text/CTA contrast in actual rendered backgrounds, especially dark hero transitions.

## Typography Roles

- display: hero and major page title
- h1: page title
- h2: section title
- h3: card title
- body: normal reading
- small: captions
- mono: metadata, tags, dates, code-adjacent labels

## Spacing Scale

- 4px micro
- 8px compact
- 12px small
- 16px base
- 24px internal section
- 32px block
- 48px section
- 72px major section
- 96px hero / large layout

## Radius

- small: tags and badges
- medium: cards and buttons
- large: hero and image containers
- pill: filters and navigation chips

## Shadows

Use soft, shallow shadows.

Avoid:

- giant blurred shadows
- glassmorphism glow
- heavy neumorphism
- random neon halo
