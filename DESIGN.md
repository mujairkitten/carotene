# Carotene — DESIGN.md

Design direction for Carotene and its tools. This file is the source of
truth for how things should look and feel. If a change contradicts it,
either the change is wrong or this file needs updating first — never
silently drift.

## What this is

Carotene is a home for small web tools for Umamusume: Pretty Derby
(Global). The tools are Track Record, a tracker for trainee
aptitudes, distances, and the trophy ledger on the way to the
Completionist title, and Checklist, a daily and content checklist
with reset countdowns. Every tool opens in its own page and keeps its data
in the visitor's browser. There is no account, no server, no tracking.

## Principles

1. **Quiet utility first.** The data is the product. Chrome stays
   neutral so the content — trainees, races, trophies — carries the page.
2. **One accent, used sparingly.** Green means Turf, action, and
   "done". Everything else is ink, dim ink, and panel greys.
3. **Dark first, light as an equal.** Both themes are first-class, not
   a dark theme with a light afterthought.
4. **Friendly, not playful.** Rounded shapes and a soft typeface, but
   no jokes, no mascots in the UI, no decoration for its own sake.
5. **Accessible by default.** Contrast, focus, keyboard, and
   reduced-motion support are part of the design, not a later pass.
6. **Same family, every tool.** The hub and every tool share tokens,
   type, and shape. A new tool brings its own mark and colour; it does
   not bring a new design language.

## Feel

Clean, dark, sporty utility — a racetrack notebook. Soft rounded
corners, subtly glass-tinted panels, one accent colour, and a faint horseshoe-cleat
texture in the background. Nothing glossy, nothing loud.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1.
Reading this as: a fan utility web app for Umamusume players, in a
clean dark sporty-utility style. ENERGY 1 because the tool is quiet
and utilitarian, not a greeting; RHYTHM 2 because the layout is
consistent with a few breaks (hub rail plus signature wordmark, app
topbar plus cards plus calendar); MOTION 1 because motion is hover
feedback and one functional modal entrance only, with no scroll
effects and no loops. The single exception to MOTION 1 is the modal entrance
(translateY 12px + scale, 0.15s), which exists so the modal's arrival
is perceivable, not as decoration.

## Colour

All colour comes from CSS custom properties. Never hard-code a hex
value in a component; use a token so every theme stays in sync.

### Dark (default)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0d0f14` | Page background |
| `--bg-alt` | `#12141b` | Alternate background |
| `--panel` | `#171a22` | Cards, tiles, modal |
| `--panel-2` | `#1d212b` | Hover / raised panel |
| `--line` | `#2a2f3a` | Borders |
| `--line-soft` | `#232733` | Subtle borders |
| `--ink` | `#eef0f5` | Primary text |
| `--ink-dim` | `#9aa3b8` | Secondary text |
| `--ink-faint` | `#7a8494` | Tertiary text, meta |
| `--accent` | `#22b573` | Turf green: actions, success, brand |
| `--accent-dim` | `#1a8f5a` | Darker accent for hover states |
| `--accent2` | `#2bcfa8` | Teal second accent, sparingly |
| `--carrot` | `#e8873a` | Carotene brand mark only |
| `--carrot-leaf` | `#22b573` | Carrot mark leaf, tracks accent |

### Light

Same tokens, different values: `--bg #f3f4f9`, `--panel #ffffff`,
`--ink #1c2029`, `--ink-dim #5b6474`, `--accent #187a4d`
(deeper green, keeps contrast on light chrome), `--carrot #c2651c`.

### Dirt (Turf/Dirt toggle)

Swaps the accent only: `--accent #e0a640` (amber), `--accent2 #c97b4a`.
In light + dirt: `--accent #7f560a`. The toggle changes the accent,
never the layout or the ink scale.

### Grades

Aptitude and grade colours run a fixed scale, green to red:
`--a #4ee38a`, `--b #9fdb5c`, `--c #e8d94f`, `--d #ffa552`,
`--e #ff7a52`, `--f #ff5c5c`, `--g #c23f5a`. Grade groups:
G1 `#2f6fd0`, G2 `#f0608c`, G3 `#55c470`. In the light theme the
grade *text* colours darken for contrast (`--a-text` … `--g-text`).

### Rules

- The Carotene carrot orange is for the Carotene brand mark only.
  It never becomes a button, link, or status colour.
- Each tool carries its own mark colour; the shell stays neutral.
- Colour is never the only signal. Links are underlined, not just
  coloured; status also differs by label or shape.

## Typography

- **One family: Quicksand** (400 / 500 / 600 / 700), loaded from
  Google Fonts with a system-ui fallback. No second font, no display
  font, no monospace in the UI. Reason: Quicksand is a rounded
  geometric sans, and its rounded letterforms match the rounded shape
  language (8–16px radii, soft tiles) and the friendly-but-utilitarian
  tone — the typeface is part of the softness, not a neutral default.
- **Body text is 16px**, line-height 1.6.
- **Minimum text size is 12px.** Nothing legible goes below it —
  no 9–11px micro-labels. If a label does not fit at 12px, shorten
  the label, do not shrink the type.
- **Weight carries hierarchy**, not size alone: 700 for the wordmark
  and page titles, 600 for labels and values, 500 for tile names,
  400 for body copy.
- Uppercase micro-labels (e.g. section labels) use 12px, 600 weight,
  and 0.13em letter-spacing — never smaller, never tighter.
- Numbers, grades, and counts use the same font as everything else.

## Shape — border radius

This is the consistency rule. The codebase previously used sixteen
different radii (3, 4, 5, 6, 8, 10, 11, 12, 14, 15, 16, 18, 21, 24px,
plus 50% and 999px). New work uses only this scale:

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | `4px` | Focus outlines, tiny inline elements |
| `--radius-sm` | `8px` | Buttons, toggles, close buttons, small controls |
| `--radius-md` | `12px` | Cards, inputs, dropdowns, inner panels |
| `--radius-lg` | `16px` | Modals, large cards, tool tiles |
| `--radius-pill` | `999px` | Pills, chips, pill buttons |
| (circle) | `50%` | Dots, circular icon buttons, avatars |

Mapping for existing work: 14px tiles and 18/21/24px panels become
16px; 10/11px controls become 12px or 8px by element size; 3/5px
become 4px. Pills stay 999px; dots stay 50%.

## Texture and motifs

- The horseshoe-cleat SVG pattern is the only background texture.
  Same geometry on hub and app. Opacity 0.10–0.14, tinted with the
  accent colour, rotated and scattered. It stays in the background:
  never raise the opacity, never put it behind text that needs
  contrast, never add a second texture.
- The Track Record mark is a 2×2 grid of rounded squares: three
  checked, one empty. The Carotene mark is a stroked line-art carrot,
  orange root with a green leaf. Both are inline SVG, never images.

## Layout

- **Hub:** one full-bleed rail holding a wrapping row of tool cards
  (at most 18.75rem wide), each with a mark, a name, and a one-line
  description, with the wordmark set below it like a signature.
  Max width 62rem, centred. The row wraps instead of scrolling — it
  is not a carousel, so no arrows and no scroll-snap.
- **App:** a topbar with the brand mark, view/backup actions, and
  settings; content in cards below. Sticky elements follow the
  z-index scale documented at the top of `trackrecord/style.css`.
- **Spacing rhythm:** gaps of 0.6rem (tight groups), 1.25rem (tile
  row), 1.5rem (page padding). Do not invent new spacing values for
  one-off elements.
- **Panels and modals:** 1px border, `--panel` background, radius
  from the scale above. A modal is a centred card over a dimmed,
  inert background — never a panel that pushes the page.

## Components

- **Buttons:** flat, 1px border or none, 8px radius, 0.15s
  transitions. Hover changes background and border colour; it never
  adds a shadow or a gradient.
- **Tiles (hub):** wide cards, faux-glass card background, 1px border,
  16px radius. Hover lifts 2px and tints the border with the accent.
  A placeholder tool is dashed, unfilled, and not focusable.
- **Pills and chips:** 999px radius, small caps where they are
  labels. Aptitude chips are not interactive and carry no button
  role.
- **Toasts:** errors are `role="alert"`; all toasts are short,
  one sentence, and disappear on their own.
- **Tooltips:** short noun phrases, never sentences.

## Motion

- Transitions are **0.15s ease**, nothing slower for UI feedback.
- Hover lift is at most **2px**, on tiles only.
- Modal entrance is translateY(12px) + scale(0.97) fading in.
- `prefers-reduced-motion: reduce` disables transitions and hover
  lift entirely. No parallax, no scroll animations, no spinners
  that never stop.

## Imagery

- Trainee icons (WebP) are fan-created content under Cygames' Fan-Created
  Content Guidelines; they are exempt from the GPL-3 licence and the
  disclaimer travels with them. They are decorative (`aria-hidden`),
  lazy-loaded, and shown at their natural size.
- No stock photos, no AI-generated illustration, no decorative
  imagery beyond the cleat texture and the two brand marks.
- Icons are inline SVG with `currentColor` where possible, so they
  follow the theme.

## Copy and voice

- Plain, short, utilitarian. Labels are nouns or verbs, not
  sentences. "Track Record", "Calendar View", "Backup", "Settings".
- About sections are one or two sentences each. If a paragraph needs
  a third sentence, it is two sections.
- No jokes, no flavour text, no exclamation marks in UI copy.
- The product never talks about itself in the first person.
- Dates, counts, and versions are exact numbers, never "many" or
  "soon" in place of a value. The My List counter is a plain number,
  not a fraction of the database size.

## Never (anti-slop list)

- **No gradients** — not in backgrounds, buttons, text, or borders.
- **No emoji** anywhere in the UI or copy.
- **No extra fonts.** Quicksand only.
- **No text below 12px.**
- **No excessive text.** Short labels, one-to-two-sentence sections,
  no paragraphs where a label will do.
- **No purple-blue gradients, glassmorphism, or neon glows.** The
  existing subtle panel glass is the limit; no new glass effects.
- **No new border radii** outside the scale above.
- **No hard-coded colours** outside the token definitions.
- **No stock imagery, no decorative illustration**, no new textures.
- **No AI-default look:** no centred-everything grids, no generic
  hero section, no "Thank You!" closer, no lorem-ipsum-style filler.
- **No new layout patterns.** A new screen reuses the hub rail or
  the app topbar-plus-cards; it does not invent a third shell.
- **No dark patterns:** no fake buttons, no placeholder tools that
  look clickable, no countdown that cannot be dismissed.

## Accessibility

- Focus-visible outlines are 2px solid accent with a 2–3px offset,
  on every interactive element.
- Appearance toggles expose `aria-pressed` and stay in sync
  everywhere they appear.
- Skip link to content on every page. Modals trap focus, dismiss
  with Escape and backdrop click, and return focus on close.
- Reduced-motion support as described under Motion.
- Touch targets are at least 1.9rem (about 30px) square.

## Themes and tokens

- Theme state is `body.light` and `body.dirt`, stored in
  localStorage, falling back to the system preference. The hub reads
  Track Record's stored settings when it has no preference of its
  own.
- New components must use tokens for every colour, and must be
  checked in all four theme combinations: dark, light, dark + dirt,
  light + dirt.
- Changing a token value changes the hub and the app together.
  Never fork a token for one page.

## Changing this file

- Propose the change, update this file first, then change the code.
- The preview copy (`trackrecord/preview/`) must stay in sync with
  the app; `tools/check-preview-sync.mjs` guards the drift.
- If a rule here blocks a real improvement, change the rule and say
  why in the commit message — do not work around it quietly.
