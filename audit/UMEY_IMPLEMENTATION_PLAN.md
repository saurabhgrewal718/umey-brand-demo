# Umey: implementation plan and record

This repo is the master for the next Shopify theme: everything is fixed here first, then the theme is rebuilt from it. The work is split into small batches that can be reviewed one at a time with `git diff -- <files>`. Nothing has been committed or pushed.

Issue IDs refer to `UMEY_VISUAL_CHECKLIST.md`. Screenshots: `audit/screenshots/after/` (rebuilt repo) and `audit/screenshots/compare/` (live store → repo before → repo after, same viewport).

**Status (13 Dec 2026):** batches 1–10 done and checked in the browser at all 8 audit widths (1920, 1440, 1280, 1024, 768, 430, 390, 360). `tsc` and `npm run build` pass. Of 81 checklist items, 68 are fixed, 8 are partly fixed and 5 are open (all photography).

---

## Batch 1 · Foundations (tokens, type, colour, shape, motion)

- **Files:** `src/styles.css` (rewritten; the try-on styles at the end are kept, with their corners squared).
- **What changed:**
  - Tokens for colour (bone, sand, line, stone, ink, midnight, plus the five intention colours), space (margins 48/32/20, sections 128/96/64), header heights and motion (150/250/700/1200ms, two easings).
  - The type scale: Plus Jakarta Sans for display, Inter for text, sentence case. One square button system.
  - Reduced-motion rules.
  - The old class names (`btn-pill`, `--navy`, `--off`) still work as aliases, so checkout, account and help needed no rewrite.
- **Fixes:** G-01 … G-08, L-01, L-03, MO-01 … MO-04.
- **Check:**
  - Homepage census at 1440: two font families and 16 type signatures (live: six families, 31 signatures).
  - Backgrounds limited to bone, sand, midnight and the intention colours.
  - Only swatches and the count badge are rounded.

## Batch 2 · Live content brought into the repo

- **Files:** `src/data.ts`, `src/images.ts`, `src/assets/live/` (28 images), `src/components/FabricImage.tsx`.
- **What changed:**
  - **Intentions:** the five live intentions replace the old ones: Discipline / Deep Navy, Stability / Grounded Brown, Clarity / Feeling Still, Reset / Warm Sand, Focus / Onyx Black, with the live one-line copy.
  - **Fabrics:** the five live fabrics replace the three old ones (Cotton Air, Recycled Microfiber 4-Way, VITA 390, Ecovero Lenzing, Bamboo Cotton French Terry). Unverified specifications are marked.
  - **Activities:** the live activities (Run, Court Sports, Yoga, Lounge, Train).
  - **Products:** gain `for` (Women/Men) and `activities` (demo tags). Product 1 is the live "Umey T-shirt", €25.
  - **Placeholder images:** the live images are copied in as labelled placeholders. They appear AI-generated and show garments outside the range; replace them with the shoot in `UMEY_IMAGE_BRIEFS.md`.
  - **Removed:** 11 unused images. Among them, `fabric-wave.gif` (2.3 MB, from Pinterest, rights not cleared), the old colour textures and the stacked logo.
- **Fixes:** F-03, I-05 (naming flagged), part of PS-01.

## Batch 3 · Header and navigation

- **Files:**
  - `src/components/Layout.tsx`
  - `src/components/icons.tsx` (new: one 1.5px icon set)
  - `src/i18n.tsx` (new keys, Dutch included)
- **What changed:**
  - Full-width sticky header: transparent over the home hero, solid after 40px or when a panel opens.
  - Navigation: Women and Men open the shop filtered; Shop by Intention; Umey World opens a full-width panel (Our Philosophy, The Practice, Our Fabrics, Journal, Umey Closet, plus two image cards).
  - Icons for search, account, Umey Closet (with count) and bag (with count).
  - The search panel has a large input, shortcuts and live product results.
  - Mobile: menu and search on the left, centred logo, bag on the right, plus a full-height drawer that locks page scroll.
  - Announcement bar in midnight with the live offer (code UMEY15), linking to Join Umey.
- **Fixes:** H-01 … H-08, S-03, M-01.
- **Check:** captured the transparent, scrolled, Umey World panel, search and drawer states (`after/st-*.png`). No horizontal overflow at 360/390/430.

## Batch 4 · Footer as a closing moment

- **Files:** `src/components/Layout.tsx`.
- **What changed:**
  - The Wave and the three brand lines reveal once in view (moved here from the homepage, as the client asked).
  - "Stay in motion" newsletter.
  - Shop / Umey World / Help columns, and a legal row with the language switch.
  - Demo links kept, de-emphasised.
- **Fixes:** FT-01 … FT-04.

## Batch 5 · Homepage

- **Files:** `src/pages/Home.tsx`.
- **What changed:** rebuilt in the live order with the live copy:
  - **Hero:** campaign diptych. The headline "Designed for the body. Aligned with the mind." is 72px with one sentence per line. Primary button plus a text link.
  - **Find your rhythm:** cover-cropped 3:4 tiles linking to `/shop?activity=`.
  - **Product:** Umey T-shirt spotlight.
  - **Shop by Intention:** the signature module. The section takes on the colour you point at and crossfades the image; phones get a rail of colour panels.
  - **Philosophy:** live copy, split into a lead and a paragraph.
  - **Ritual:** three staggered steps; step 3 opens the Closet.
  - **New to Umey:** image plus navy panel.
  - **Made with intention:** five 1:1 macros.
  - **Removed:** fake slideshow controls, the "As seen on you" UGC block, Journal and the statement band.
- **Fixes:** HE-01 … HE-06, R-01 … R-05, PS-01, I-01 … I-07, P-01 … P-03, RI-01, F-01, F-02, J-01, L-02, M-02 … M-04.
- **Check:**
  - The headline stays inside the left frame at every desktop width: text ends at 789px with the seam at 839px (1440), 733 / 852 (1280) and 580 / 681 (1024).
  - The "NEW IN" stamp baked into the hero photo is cropped out at 1920.

## Batch 6 · Product card and Umey Closet

- **Files:**
  - `src/components/ProductCard.tsx`
  - `src/closet.tsx` (new, saved in localStorage for the demo)
  - `src/main.tsx`
  - `src/pages/Closet.tsx` (new)
  - `src/App.tsx` (`/closet` route; old fabric links redirect through `FABRIC_ALIASES`)
- **What changed:**
  - Cards crossfade to the second image on hover.
  - A save button sits beside the link, not inside it, so both work with a keyboard.
  - Closet page with an empty state.
- **Fixes:** RI-02, MO-03.

## Batch 7 · Collection

- **Files:** `src/pages/Shop.tsx`.
- **What changed:**
  - Editorial header: eyebrow, title, one line.
  - Sticky quiet filters (Women & Men, Activity, Intention, Category, Fabric, Size), Clear all, piece count and sort.
  - 4/3/2-column grid with one editorial tile: the intention you came from, or the fabric story.
  - An empty state with two routes.
- **Fixes:** C-01, C-02.

## Batch 8 · Product page

- **Files:** `src/pages/ProductPage.tsx`.
- **What changed:**
  - Two-column 4:5 gallery; on mobile a swipe rail with a counter.
  - Buy box:
    - Eyebrow, 28px title, 20px price.
    - Colour shown with its intention.
    - Joined size row, size guide, inline "Find your size".
  - A 56px full-width Add to bag and a save button; the quantity stepper is removed.
  - Accordions, then a fabric story band and "Pairs well with".
  - The mobile buy bar appears only after the main button scrolls away.
- **Fixes:** PD-03, PD-04, PD-06. Repo side of PD-01, PD-02, PD-05.
- **Check:** at 390 the bar is hidden at the top and at 500px of scroll, and shown at 1400px; the gallery counter reads 3 / 4 after two swipes.

## Batch 9 · Secondary pages

- **Files:**
  - `src/pages/CartPage.tsx`, `Intention.tsx`, `Fabrics.tsx`, `Philosophy.tsx`, `Placeholder.tsx`
  - `src/components/IntentionCard.tsx`, `Popup.tsx`, `Accordion.tsx` (styles)
- **What changed:**
  - **Cart:** "Your bag", a sand summary, a square Checkout and an empty state.
  - **Shop by Intention:** a header with jump links, then one band per intention with its line and pieces.
  - **Our Fabrics:** all five fabrics, numbered, with specifications flagged.
  - **Philosophy:**
    - Intro uses the live copy.
    - Values use the intention colours.
    - New `#the-practice` section: the ritual, with placeholder descriptions for the client.
    - The duplicate closing band is removed (the footer already closes).
  - **404:** the Wave and two routes forward.
  - **Pop-up:** square close button and the join image.
- **Fixes:** S-01, S-02, S-05 … S-07, L-04.

## Batch 10 · Tablet and mobile compositions, final QC

- **Files:** `src/styles.css`.
- **What changed:**
  - 601–900 tablet range: two-up rails, side-by-side philosophy and join, three-column ritual, 62% gallery frames, and the intention page in two columns.
  - Long button labels wrap below 600px.
  - Hero: 2/1 split at 901–1439 with fluid type.
- **Fixes:** M-05, R-04.
- **QC:**
  - 12 pages × 8 widths: page width equals viewport everywhere, and no script errors.
  - Rendered screenshots reviewed for every page at 1440 and 390, the home, product and intention pages at 768, and the home folds at 1920 and 1024.

## Batch 11 · Fabric loops (client request, 13 Dec)

- **Files:** `scripts/make-fabric-loops.py` (new), `src/assets/live/fabric-*-loop.mp4` and `fabric-*-still.jpg` (new), `src/components/FabricImage.tsx`, `src/images.ts`, `src/data.ts`, `src/pages/Home.tsx`, `src/pages/ProductPage.tsx`, `src/styles.css`.
- **What changed:**
  - Each fabric shows a silent, seamless 6-second loop: a slow wave rolls across the folds and the light moves with it. It is made from the fabric still with ffmpeg; no new imagery.
  - Used in Made with intention, on the Fabrics page and in the product page fabric band.
  - 720×720 H.264, 320–520 KB each, 2.1 MB for all five. MP4 is far smaller than GIF: the old single Pinterest GIF was 2.3 MB on its own.
  - Wave strength raised after client review: the folds move up to 16px (was 8) and the light swings 9% (was 6%).
  - A loop downloads only when it comes within 200px of the screen and pauses when it leaves. Under reduced motion no video loads; the loop's first frame shows instead.
  - The Bamboo crop moved right so the whole mark is in frame.
- **QC:** loops play at 1440 and 390, and pause when scrolled away. On the 390 rail only the visible tiles load. Under reduced motion there are no video requests and five stills show. Type check and build pass.


## Batch 12 · Umey Circle pop-up (client request, 13 Dec)

- **Files:** `src/components/Popup.tsx`, `src/components/icons.tsx` (ticket, layers and star icons), `src/i18n.tsx` (Dutch), `src/styles.css`.
- **What changed:** the two-column pop-up (photo left, copy right) now carries the client's Umey Circle copy: "Join Umey Circle.", the benefits line, three benefits with icons, email, "Become a member" and "Complimentary membership. More than what you wear."
- **One view, no scrolling:** vertical spacing and the headline size follow the window height. On phones and tablets the card is one column, and the photo takes whatever height is left (up to 240px), so it shrinks before the copy would scroll.
- **Unchanged:** when it shows (once, after 15 seconds or on exit intent, never on bag, checkout or account) and how it closes (X, Esc, click outside).
- **QC:** no scrolling at 1920 × 1080, 1440 × 900, 1509 × 752, 1280 × 720, 1366 × 640, 1024 × 600, 768 × 1024, 430 × 932, 390 × 844, 375 × 667, 360 × 800 and 360 × 640, and in Dutch at the shortest sizes. Focus moves to the close button on open.
---

## Not code: what still needs doing

**Shopify admin, when the theme is rebuilt from this repo**
- Header and footer as theme header and footer groups, not homepage blocks (H-02).
- Menus, pages and collections for Women, Men, the activities, the intentions, Philosophy, The Practice and Umey Closet (H-06, R-02, I-07).
- Product content:
  - Remove "Demo Product" and the Prop 65 disclosures.
  - Add the real description, fit, care and delivery copy (PD-02).
  - Add size variants XS–XL (PD-05).
- Complementary products for "Pairs well with" (S-01). Hide the empty blog (S-04). Fix "The practise" in the live menu (FT-02).
- Keep the UMEY15 discount code active: the announcement bar uses the live offer and code.

**Client copy (marked with [brackets] in the repo):** product description, details and fit, care, delivery and returns, the descriptions of the three Practice steps, and fabric compositions marked "to be confirmed".

**Photography (PH-01 … PH-05):**
- A real campaign and product shoot of the actual range, to `UMEY_IMAGE_BRIEFS.md`.
- Product photos are needed in each of the five colours: the current tee photos show one mauve tee.

## How to review

```
git status
git diff --stat
git diff -- src/styles.css                  # batch 1 and 10
git diff -- src/data.ts src/images.ts       # batch 2
git diff -- src/components/Layout.tsx       # batches 3–4
git diff -- src/pages/Home.tsx              # batch 5
npm run dev                                 # then open http://localhost:5173/
```

Suggested commits, if you want them separate: one per batch, in the order above. Nothing is pushed: a push to `main` republishes the public GitHub Pages demo.
