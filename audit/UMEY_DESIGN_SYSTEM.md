# Umey: refined visual design system

Status: proposed, and implemented in this repo (`src/styles.css` `:root`). Every value below exists to fix a specific problem found in the audit (issue IDs in brackets refer to `UMEY_VISUAL_CHECKLIST.md`). Nothing here is decorative.

What it preserves: the wave logo files, Plus Jakarta Sans for headlines and Inter for text (the type pairing already approved for the repo), the five intention colours from the live store, and the warm off-white base.

What it changes, and why:

| Change | From (live / repo) | To | Why |
|---|---|---|---|
| One headline face | Live: Inter only, mostly bold uppercase. Repo: Plus Jakarta Sans | Plus Jakarta Sans 500 for every headline | The live theme dropped the display font. Its 6 different headline treatments (22–48px, weights 500–700, tracking −1.68 to +2.08px) read as six different brands [G-02]. |
| Sentence case headlines | Live: ALL CAPS | Sentence case. Caps only for 12px tracked labels and navigation | All-caps bold Inter at 28–48px is the "generic Shopify" signal. Sentence case matches the lowercase `umey` wordmark and feels calmer [G-03]. |
| One off-white | Live: 7 near-identical off-whites + white | `--bone` page, `--sand` panel | Seven backgrounds that differ by 1–3% look like mistakes, not choices [G-05]. |
| Announcement bar colour | Live: butter yellow `#F7E3A1` | `--midnight` | Yellow is outside every Umey palette and fights the hero [H-01]. |
| One corner radius | Live: 0px buttons, 14px PDP buttons, pill contact button. Repo: pills, 14px floating header | 0px everywhere except colour swatches (circles) | Three radius systems on one site. Square corners are the fashion norm (Varley, COS, Arket, Aman) [G-06]. |
| Full-width header | Repo: floating rounded "pill" bar | Full-width bar, transparent over the home hero | A floating rounded bar reads as SaaS, not fashion [H-04]. |

## 1. Colour

### Neutrals (UI)

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--bone` | `#F7F5F1` | Page background | — |
| `--paper` | `#FFFFFF` | Inputs, product image wells on dark sections only | — |
| `--sand` | `#ECE7E0` | Panels, editorial bands, cart summary | — |
| `--line` | `#D9D2C8` | 1px dividers, input borders | — |
| `--stone` | `#6B625B` | Secondary text, prices on cards, captions | 5.6:1 on bone |
| `--ink` | `#2A2420` | Primary text, outline buttons | 14.2:1 on bone |
| `--midnight` | `#0A1A2A` | Primary buttons, announcement bar, footer | 16.9:1 with bone |

### Intention colours (product and intention contexts only)

Taken unchanged from the live store, so the swatches still match the garments in the photography.

| Intention | Colour name | Hex | Text on it |
|---|---|---|---|
| Discipline | Deep Navy | `#22364A` | `--bone` |
| Stability | Grounded Brown | `#4B3432` | `--bone` |
| Clarity | Feeling Still | `#C9D8F3` | `--midnight` |
| Reset | Warm Sand | `#D8CABC` | `--ink` |
| Focus | Onyx Black | `#111111` | `--bone` |

Rule: intention colours never appear as generic UI colour (no navy buttons that are "Discipline"). They appear as swatches, as the Shop by Intention panel tint, and as the intention page accent.

Retired: repo `--green #1E3A32` (Growth is no longer an intention), repo `--blue #C7D4E1` panels (replaced by `--sand`), live `#F7E3A1`, live `#1A1A1A` footer, live pure `#000` text.

### States

| State | Value |
|---|---|
| Hover, primary button | background `#1B2E44` |
| Hover, outline button | background `--ink`, text `--bone` |
| Hover, text link | underline thickness 1px → 2px |
| Selected (size, filter chip) | background `--ink`, text `--bone` |
| Focus ring | 2px `#4A7FB0`, offset 2px (kept from the repo; meets 3:1 against bone) |
| Error | `#A3261A` |
| Disabled | 40% opacity, `cursor: not-allowed` |

No shadows. Open panels (Umey World, search) are separated by a 1px line and an 18% midnight scrim over the page; the drawer by a 45% scrim. No gradients except bottom image scrims for text legibility: tiles `linear-gradient(to top, rgba(10,26,42,.55), rgba(10,26,42,0) 60%)`; the hero, where white type sits over a pale garment, uses a deeper one (`.66` at the bottom, `.4` at 28%, clear by 62%).

## 2. Typography

Families: `--display: "Plus Jakarta Sans Variable"` (400 for 40px and up, 500 below), `--sans: "Inter"` (400, 500, 600). Two families. Large display type is set lighter, as Lululemon (Saans 400 at 64–72px) and Aman (all 400) do: weight drops as size grows, so big headlines feel calm rather than loud. The live store's Georgia (rhythm captions) and Arial (cart badge) fallbacks are removed [G-01].

| Role | Family | Desktop | Mobile (≤900px) | Line height | Tracking | Case |
|---|---|---|---|---|---|---|
| Hero | display 400 | 72px (1440+); `clamp(44px, 5.2vw, 72px)` 901–1439 | 38px | 1.02 | −0.035em | Sentence, one sentence per line |
| Display | display 400 | 56px | 34px | 1.05 | −0.03em | Sentence |
| H2 section | display 400 | 40px | 28px | 1.1 | −0.025em | Sentence |
| H3 | display 500 | 28px | 22px | 1.2 | −0.02em | Sentence |
| Title (cards, panels) | display 500 | 22px | 19px | 1.25 | −0.015em | Sentence |
| Body L | Inter 400 | 18px | 16px | 1.6 | 0 | Sentence |
| Lead | display 400 | 24px | 20px | 1.35 | −0.015em | Sentence |
| Body | Inter 400 | 16px | 15px | 1.6 | 0 | Sentence |
| Small | Inter 400 | 14px | 14px | 1.5 | 0 | Sentence |
| Label / eyebrow | Inter 600 | 12px | 11px | 1.3 | +0.14em | UPPER |
| Navigation | Inter 500 | 13px | 15px (drawer) | 1 | +0.08em (drawer 0) | UPPER (drawer: Sentence) |
| Button | Inter 600 | 12px | 12px | 1 | +0.14em | UPPER |
| Text link | Inter 600 | 12px | 12px | 1 | +0.14em, 1px underline at 6px | UPPER |
| Accordion row | Inter 500 | 13px | 13px | 1 | +0.08em | UPPER |
| Price (product page) | Inter 500, tabular | 20px | 20px | 1.3 | 0 | — |
| Product name (card) | Inter 500 | 15px | 14px | 1.35 | 0 | Sentence |
| Price (card) | Inter 400, tabular | 15px | 14px | 1.35 | 0 | — |
| Price (PDP) | Inter 500, tabular | 20px | 18px | 1.3 | 0 | — |

Rules:
- Minimum text size 11px on mobile, 12px on desktop. The live intention cards use 10px [I-04].
- Measure: body copy max 60ch (about 560px at 16px). The live philosophy paragraph runs 6 lines of 16px at 29px line height in one block [P-02].
- `text-wrap: balance` on all headlines so the hero never breaks as "BODY. / ALIGNED WITH THE / MIND." [M-04].
- Word spacing `.08em` on display text (kept from the repo; tight tracking otherwise closes word gaps).

## 3. Spacing and layout

Spacing scale (px): `4 8 12 16 24 32 48 64 96 128`. Nothing outside it.

| Token | Desktop ≥1280 | Laptop/tablet 901–1279 | Mobile ≤900 |
|---|---|---|---|
| `--margin` page side margin | 48 | 32 | 20 |
| `--section` vertical padding | 128 | 96 | 64 |
| `--section-tight` | 64 | 56 | 40 |
| `--gutter` grid gap | 24 | 20 | 12 |
| Heading → content | 48 | 40 | 24 |
| Heading → description | 16 | 16 | 12 |
| Description → CTA | 32 | 32 | 24 |
| Header height | 72 | 64 | 56 |
| Announcement bar | 36 | 36 | 32 |

One horizontal edge for everything. On the live homepage the left content edge varies by section: 64, 40, 122, 10, 112, 200 and 40px [L-01]. Here every section starts at `--margin`. Full-bleed imagery goes to 0. `--page-max: 1760px` caps content on very wide screens, with imagery still bleeding.

Grid: 12 columns desktop, 6 tablet, 4 mobile, `--gutter` gaps.

| Pattern | Desktop | Tablet | Mobile |
|---|---|---|---|
| Product grid | 4 col, row gap 48 | 3 col, row gap 40 | 2 col, row gap 32 |
| Activity / intention tiles | 5 col | horizontal scroll, 3.2 visible | horizontal scroll, 1.25 visible (edge preview) |
| Editorial split | 7 / 5 columns | 6 / 6 | stacked, image first |
| PDP | gallery 7 col / info 5 col (sticky) | 6 / 6 | gallery full-bleed swipe, info below |

Breakpoints: `1440`, `1280`, `1100`, `900`, `600` (max-width queries). 1440: the hero switches to a 2/1 split. 1100: five-across rows become rails. 900: phone layouts. A separate 601–900 range gives tablet portrait its own compositions (two-up rails, side-by-side philosophy and join, three-column ritual) so a single frame never fills the whole screen.

## 4. Imagery ratios

| Use | Desktop | Mobile | object-fit |
|---|---|---|---|
| Home hero | full viewport minus bars (min 640, max 960). Diptych 7/5 columns at 1440+, 2/1 at 901–1439, so the headline always sits inside the left frame and never crosses the seam | single portrait image, `100svh` minus bars; tablet (601–900) the same | cover, focal point per image |
| Activity tile | 3:4 | 3:4 | cover (never `contain`, the cause of the live letterboxing [R-01]) |
| Product card | 4:5 | 4:5 | cover |
| Intention image | 4:5 | 4:5 | cover |
| Editorial portrait | 4:5 | 4:5 | cover |
| Fabric macro | 1:1 | 1:1 | cover |
| Journal | 3:2 | 3:2 | cover |

Every image has an explicit `object-position` focal point in data, so mobile crops can differ from desktop.

## 5. Components

Buttons (all square, 0 radius):

| Variant | Height | Padding | Style |
|---|---|---|---|
| Primary | 48 (PDP add to bag: 56, full width) | 0 32 | `--midnight` fill, `--bone` text |
| Secondary | 48 | 0 32 | 1px `--ink` outline, transparent |
| On image | 48 | 0 32 | `--bone` fill, `--midnight` text |
| Text link | — | — | Inter 600 12px, uppercase +0.14em (same voice as buttons), 1px underline offset 6px, 2px on hover |

One primary action per view. The live hero shows two stacked white buttons ("NEW COLLECTION" is not a link, it looks like one) [HE-05].

Other components:
- Inputs: 48px, 1px `--line` border, 0 radius, `--paper` fill, 15px text. Focus: border `--ink`.
- Size chips: 48×48 min, 1px `--line`, selected `--ink` fill.
- Colour swatches: 28px circles with 2px bone inner ring. Selected: 1px `--ink` outer ring at 3px offset. They are the only round element, because a colour sample is round by convention.
- Accordions: 1px `--line` dividers between items, 56px rows, `+`/`−` glyph, body fades in over 250ms.
- Icons: 20px box, 1.5px stroke, round caps, `currentColor`. Header icons: search, account, closet (bookmark), bag. Text labels like "Bag (0)" and "SIGN IN / SIGN UP" are replaced by icons plus a 10px count badge (the one rounded element besides swatches, so a number reads as a count). The live header mixes a 14px bold underlined text link with 16px icons [H-05].
- Borders: 1px only. No 2px borders except the selected thumbnail.

## 6. Motion

| Token | Value | Use |
|---|---|---|
| `--dur-micro` | 150ms | colour, underline, opacity on hover |
| `--dur-ui` | 250ms | drop-down, drawer, header solidify, accordion |
| `--dur-reveal` | 700ms | image crossfade (intentions, card second image) |
| `--dur-cinematic` | 1200ms | hero image settle on first load only |
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | anything entering |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | crossfades |

Removed: the live `cubic-bezier(0.34,1.56,0.64,1)` overshoot (a bounce) [MO-02]; the 0.7s fade on every block. Kept: the repo's navy Wave sequence (client-requested), moved into the footer as the closing moment.

Rules: no scroll hijacking, no parallax, no auto-advancing carousels (the live intention slideshow auto-rotates and needs a "Pause slideshow" link [I-06]). Under `prefers-reduced-motion`, every transform is removed and opacity changes take 150ms.

## 7. Editorial patterns (homepage rhythm)

1. Cinematic: full-bleed hero diptych.
2. Discovery: Find your rhythm, five activity tiles.
3. Product: the Umey T-shirt spotlight (one large editorial product, not a lonely grid card).
4. Signature: Shop by Intention, a typographic list that recolours the panel and swaps the image.
5. Intimate: Philosophy, offset image and short copy.
6. Process: the Umey Closet ritual, three staggered steps (controlled asymmetry).
7. Membership: New to Umey, image and navy panel.
8. Detail: Made with intention, fabric macros.
9. Closing: navy footer with the Wave, three messages, newsletter, links.

Light and dark alternate: image → bone → bone → intention colour → bone → sand → navy → bone → navy. Join Umey and the footer newsletter are kept apart (fabrics sit between them) so two sign-up asks never stack. The page never runs two "centred heading + row of cards" sections back to back.
