# Bite App — Design System

> **Atrevida y pop por fuera. Seria y de negocio por dentro.**
> Bold and pop on the outside. Serious and business on the inside.

Bite App is **QR-ordering software for restaurants** (mesa → app → cocina), built for
the Chilean hospitality market. Diners scan a code at the table and order directly;
the kitchen receives the order without a waiter as middleman. The product is B2B —
the customer is the **restaurant owner / manager**, not the diner.

The brand's whole job is to make that owner stop scrolling, feel the pain of the old
service model, and book a demo. The marketing voice is loud, editorial and a little
punk; the product voice (inside the app) is calm, exact and operational. This design
system holds both.

---

## Sources

- `uploads/brandbook con logo ok.pdf` — **Brand & Marketing Book** (29 pages, Spanish).
  The single source of truth for everything here: la gran idea, el motor estético,
  fotografía, color, tipografía, voz, personajes, guardrails. Page references used
  throughout this readme point at that PDF.
- Rendered reference pages live in `pdf_pages/` (working scratch; safe to delete).
- No codebase, Figma file, or product screenshots were provided. The **UI kit** in
  this system is therefore a *plausible reconstruction* of the Bite App product built
  strictly from the brand foundations — it is explicitly flagged as not sourced from
  real product code. See `ui_kits/bite-app/README.md`.

---

## The Big Idea (la gran idea)

The brand hijacks instantly-recognizable formats — a newspaper front page, a record
sleeve, a 1-star review, a magazine cover — and smuggles its message inside. The
familiar format lowers the reader's guard; the unexpected content sets the hook.

**The anchor line:** *"El garzón nunca fue el problema. El sistema que lo obliga a
ser cuello de botella, sí."* (The waiter was never the problem. The system that forces
him to be the bottleneck is.) The villain is always **the old system**, never a person.

**The aesthetic engine — old vs. new in one image:**
- **LO VIEJO** — a photo that looks like the '80s: warm, yellowed, hard flash, grain.
- **LO NUEVO** — condensed, contemporary, brutal type that stomps over the photo.
- **EL CONCEPTO** — collage. Magazine cut-outs, own photos, AI images, paper/sticker
  textures. *Never text on a neutral background.*

**The key limit (why it never reads as fast food):** the subject is never appetizing
food — it's a *situation* (frustration, waiting, attitude). The copy talks to the
owner ("tu restorán se está quedando atrás"). The language is business: stars, reviews,
rondas, ticket, hora peak.

---

## CONTENT FUNDAMENTALS — how Bite App writes

**Language:** Chilean Spanish, B2B. Industry slang is a feature: *garzón, ronda, hora
peak, piscola, ticket, comanda, mesa, reseña.* Never tech jargon, never cold corporate
tone, never empty promises.

**Address:** Always **tú** (informal "you"), spoken to the **owner**. "Tu cocina está
impecable. Tu servicio te está costando estrellas." The reader is the protagonist; the
copy describes *their* business.

**Tone:** Direct, short, dry edge ("filo seco"). Not boomer, not try-hard Gen-Z. A line
should be able to live alone on a poster.

**Humor:** On the *situation*, never the person. Laughing at "el garzón que dice 'ya voy'
y nunca llega" — fine. Laughing at a client, an owner, or someone's age — never. The
joke always points at the old system.

**The formula:** `recognizable format + real industry problem + humor about the situation`.

**Casing:** Headlines and display run **UPPERCASE** and giant. Eyebrows are uppercase,
widely tracked, often numbered like a chapter: `06 · COLOR`. Body is sentence case.

**CTA:** The conversion close is a DM or a demo, asked directly, never begging:
*"Te mostramos cómo en un toque."*

**Emoji:** Not part of the brand. The "icons" are typographic and editorial (stars,
arrows, stamps), not emoji.

**Example voice (verbatim from the book):**
- *"BREAKING: el 'ya voy' del garzón fue declarado oficialmente extinto."*
- *"Hay dos tipos de restoranes: los que evolucionan y los que después preguntan cómo lo hicieron los demás."*
- *"Sin esperas, sin trabas, sin 'disculpe, ¿me toma la orden?'."*
- *"Los que avanzan no piden permiso."*

**The product voice** (inside the app, dashboards, ticket data) drops the swagger:
neutral sans, plain operational labels (Mesa 12 · 3 ítems · $14.300), numbers and
status. The swagger lives in marketing; the app is the "serious business" interior.

---

## VISUAL FOUNDATIONS

**Colour.** Núcleo: **rojo `#E63016`, amarillo `#FFC400`, blanco `#FFFFFF`, negro
`#141414`**; **azul `#1A37D6`** is a campaign-only wildcard ("remix / cultura pop").
The cardinal rule: **never the colours at equal weight.** A piece is mostly ink-black
or paper-white, with red carrying urgency/headline/impact and yellow as the playful
accent + giant type. Blue appears rarely, on purpose. Imagery is warm — amber pushed
up, blue pulled down — so photography always leans nostalgic, never cool/clinical.

**Type.** Three voices (see `tokens/typography.css`):
- **Voz 1 · Display brutal** — condensed, heavy, UPPERCASE, *gigante*, overlapping the
  image. Impact and emotion. Real: Druk / Anton / Archivo Black. → ships as **Anton**.
- **Voz 2 · Serif periódico** — condensed slab/serif, tabloid masthead, only on "news"
  pieces. → ships as **Bevan**.
- **Voz 3 · Sans neutra** — clean sans for info and key messages; clarity + credibility.
  Helvetica / Inter / Neue Haas. → ships as **Inter**.

**Backgrounds.** Two homes: **ink-black** (`--ink-900`, default for marketing/app
chrome) and **paper/newsprint** (`--paper`, `--newsprint`, the editorial "respiro").
Real campaign pieces are full-bleed treated photos under stomping type — never type on
flat neutral. Decorative gradients are *not* the brand; warmth comes from the photo
treatment, not CSS gradients.

**Photography treatment (the "viejo").** Every image — own, stock or AI — gets the same
pass: warm/yellow tint, film grain, hard direct flash (disposable-camera look, sharp
shadows), slightly burnt/faded analog saturation. Subject = a *situation*, never a
glossy plate of food.

**Motion.** Snappy, punchy, never floaty. Short durations (120–200ms), `--ease-snap`
for most, a slight `--ease-pop` overshoot for stamps/stickers. No long ambient loops on
content; fades are quick. Respect `prefers-reduced-motion`.

**Hover / press.** Hover darkens fills (`--red` → `--red-dark`) or flips a knockout
(ink ↔ paper). Press uses a quick **shrink** (`scale(.97)`) and/or removes the sticker
shadow so the element looks "pushed into the page." No glow.

**Borders.** Brutalist hard outlines — default `2px` solid ink (`--bw`), occasionally
`3px`. Dashed `2px` outlines read as the **stamp / label** motif from the logo. Hairlines
(`--border-hair`) divide on dark surfaces.

**Shadows.** Two systems. (1) **Sticker / hard-offset** — `4px 4px 0` with *no blur*, in
ink or red, for chips, stamps and posters (the dominant brand shadow). (2) **Soft
editorial card** — a faint blurred elevation, used sparingly only on white paper
surfaces. No soft purple glows.

**Radii.** Sharp by default (`--radius-0`). Inputs/cards on paper get `3–6px`. The only
fully-round element is the **pill / capsule** used for stamps, tags and status chips.

**Cards.** Marketing cards = square corners, hard `2px` ink border, optional sticker
shadow, often a colour block or treated photo. Product cards = white/`--newsprint`,
`6px` radius, hairline border, soft card shadow. Both stay flat and editorial.

**Transparency / blur.** Used minimally — a translucent ink scrim over photos so white
type stays legible ("protection" comes from solid colour blocks and scrims, not
ubiquitous glass/blur). Avoid frosted-glass everywhere.

**Layout rules.** Big type breaks the grid on purpose and overlaps imagery; eyebrows
and chapter numbers anchor the top-left; content blocks are generous and editorial.
Each piece intervenes **one** recognizable format — don't mix formats in one piece.

---

## ICONOGRAPHY

Bite App is **not** an icon-forward brand. Its "icons" are largely **typographic and
editorial**: numbers (`01 / 02 / 03`), star glyphs for ratings, arrows (`→`), and the
**stamp/sticker** device borrowed from the logo. Emoji are **not** used. There is no
custom icon font in the brandbook.

For functional UI (the app dashboard, settings, table maps) the system needs a real
line-icon set. No proprietary set was provided, so the system **substitutes
[Lucide](https://lucide.dev)** (MIT) loaded from CDN — chosen because its `2px`
geometric stroke matches the brutalist line weight and pairs cleanly with Inter. This
is a **flagged substitution**; swap for the real product icon set when available.
Document any new icon usage here.

- **Brand mark / logo:** `assets/logo-mark.png` (red on transparent),
  `assets/logo-mark-black.png` (on ink). A concentric striped "sello/etiqueta" isotype
  that winks at a QR code, with vertical `BITEAPP` lock-up. Extracted from the brandbook.
- **Rating star:** use a filled star glyph (★) or Lucide `star`, brand yellow on fills,
  red when "alert".
- **Reference creatives:** `assets/imagery/example-*.png` — three sample pieces lifted
  from the brandbook moodboard, kept *only* as aesthetic reference (they show the
  flash-photo + brutalist-type treatment and the "1-star review / elder-with-attitude"
  archetypes). They are third-party moodboard images, **not** Bite App owned assets.

---

## VISUAL SYSTEM DECISIONS (the recipe)

When building a Bite App piece, commit to this rhythm:
- **Two background homes only:** ink-black or paper/newsprint. Pick one per surface.
- **Red = urgency & headline, Yellow = accent & giant type, never 50/50.**
- **Display type stomps the image; eyebrow + chapter number anchors top-left.**
- **One format per piece** (a paper, a review, a ticket…), intervened — never plain.
- **Sticker shadow + hard border** for anything that should feel like a stamp/label.
- **Humor at the system, copy at the owner, situation (not food) in the photo.**

---

## INDEX — what's in this folder

| Path | What |
|---|---|
| `styles.css` | Global entry. Consumers link this one file. `@import`s tokens + fonts. |
| `tokens/colors.css` | Core palette, tints, neutral ramp, semantic aliases. |
| `tokens/typography.css` | Three font voices, type/weight/leading/tracking scales. |
| `tokens/spacing.css` | Spacing, radii, borders, shadows, motion, layout tokens. |
| `tokens/fonts.css` | Webfont loading (Anton / Bevan / Inter substitutes). |
| `guidelines/*.card.html` | Foundation specimen cards (Type, Colors, Spacing, Brand). |
| `components/` | Reusable React primitives (Button, Badge, Stamp, Card, Input, …). |
| `ui_kits/bite-app/` | Product UI kit — owner dashboard, table map, live orders. |
| `slides/` | Marketing/editorial slide templates (poster, review, breaking-news…). |
| `assets/` | Logo marks + reference imagery. |
| `SKILL.md` | Agent-Skill manifest so this system works inside Claude Code. |

**Components:** see `components/` — `core/` (Button, Stamp, Badge, Tag, Card),
`forms/` (Input, Select, Toggle), `feedback/` (Toast, RatingStars). Each ships
`Name.jsx` + `Name.d.ts` + `Name.prompt.md` and a directory `@dsCard`.

**Namespace:** components are exposed at `window.BiteAppDesignSystem_e023b0.<Name>`.
