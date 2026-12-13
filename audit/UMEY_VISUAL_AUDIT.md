# Umey: visual design audit

**Site audited:** https://umey.world (live Shopify store, Horizon-based theme), 13 December 2026.
**Method:** rendered pages in Chrome (Playwright), not source. 11 pages at 8 viewports (1920, 1440, 1280, 1024, 768, 430, 390, 360), plus interactive states (navigation, search, cart, mobile header), computed-style measurements of every text and colour on the homepage, the original file of every image, and a scroll recording at desktop and mobile (`audit/video/`). Competitors were captured and measured the same way.
**Where fixes go:** this repo, which is the master for the next Shopify theme. What changed is in `UMEY_IMPLEMENTATION_PLAN.md`; every issue and its status is in `UMEY_VISUAL_CHECKLIST.md`.

---

## 1. Executive summary

**Current visual score: 30 / 100** (live store, weighted framework below). For comparison, the premium references score 72–86 on the same rubric.

Umey has three assets most young brands lack:
- a distinctive mark (the wave smile);
- an ownable idea (colours that stand for intentions: Discipline, Stability, Clarity, Reset, Focus);
- a calm, specific line: "Designed for the body. Aligned with the mind."

The live store hides all three behind problems that read as "unfinished" within three seconds:

1. **The store has no navigation outside the homepage, and none on mobile.** The header is built into the homepage hero section. The product, collection, cart, search, contact, blog and 404 pages have no logo, menu or bag. Even on the homepage the header scrolls away. At 390px there is no menu button: search, account, closet and bag sit off-screen and the page scrolls sideways.
2. **The photography is generated, and shows clothes Umey doesn't sell.** The hero and product images are files named `ChatGPT_Image_23_sep._2026_…`. Most lifestyle images are 1024×1536, a common image-generator size. The only product, "Umey T shirt" (€25), is illustrated with a yellow jacket and skirt. Across the site the images show navy sets, a pink tennis dress, a brown hoodie and more, none of them in the range.
3. **There is no typographic system.** About 30 text styles on one page. Six section headings use six different sizes, weights and tracking values. The hero headline (28px) is smaller than most section headings. Captions fall back to Georgia, and the cart badge to Arial.
4. **There is no shared grid.** The homepage's left content edge moves between 10, 40, 64, 112, 120, 122 and 200px from section to section. Images are letterboxed (`object-fit: contain`) inside frames of a different shape.
5. **Template and placeholder content is visible.** "Umey T shirt Demo Product" and two California Prop 65 cancer and alcohol warnings appear on a Dutch T-shirt page. The footer repeats the same four links under three headings. The navigation leads to `/`, to `#` or to 404 pages. The blog is empty.

None of this is a matter of taste: each point is measurable and fixable. Once the structure is fixed, the remaining gap to Alo, Varley or Lululemon is almost entirely photography: one real campaign, of the real range, art-directed as one world.

**What was done:** every structural, typographic, layout, component, mobile and motion issue is fixed in this repo (see the checklist for the verified list). Photography is briefed in `UMEY_IMAGE_BRIEFS.md`. The live images are in the repo as labelled placeholders until the shoot exists.

## 2. First impression (three seconds, new visitor)

| Question | Live | Evidence |
|---|---|---|
| Feels like an international premium fashion brand? | No | Hero inset on a grey band, uneven seam, 28px caps headline, butter-yellow promo bar. `home-1440-fold.jpg` |
| Category immediately understandable? | Partly | Activewear is clear from the images; the store sells one T-shirt that never appears on the homepage. |
| Recognisable identity? | Weak | The wave mark is there; everything around it is default theme. |
| Photography creates desire? | Superficially, then distrust | Glossy LA lifestyle, but generated, inconsistent settings, garments not for sale. |
| Typography sophisticated? | No | Bold all-caps Inter, six heading treatments, Georgia fallback. |
| Strong focal point? | No | Two images compete; two stacked buttons sit bottom-right; the headline sits bottom-left at 28px. |
| Communicates confidence? | No | Small headline, stamp graphic, hedged double CTA. |
| Professionally art-directed? | No | Seven margins, letterboxing, mixed `contain` and `cover`. |
| Comparable to premium competitors? | No | 30 vs 72–86. |
| Exposes an unfinished template? | Yes | No header off the homepage, "Demo Product", Prop 65, "Powered by Shopify", dead links. |
| Feels generic or AI-generated? | Yes | `ai-luxury-header` and `ai-rhythm` blocks (Shopify's AI block generator), generated imagery. |

The five biggest factors, in order: (1) photography provenance and relevance, (2) missing global and mobile navigation, (3) the hero composition, (4) typographic chaos, (5) visible template content.

## 3. Scores

Same rubric for every site. Umey scores are mine, from the evidence in this audit. Competitor scores come from the research pass (measured values and screenshots in `audit/screenshots/competitors/`), spot-checked against the screenshots.

| Parameter (weight) | Umey live | Umey repo, before | Umey repo, after* | Alo | Nike | Lululemon† | Varley | Vuori | Aman‡ |
|---|---|---|---|---|---|---|---|---|---|
| Photography & art direction (20%) | 3 | 4 | 4 | 8 | 8 | 9 | 9 | 8 | 9 |
| Layout & composition (15%) | 3 | 6 | 8 | 7 | 7 | 9 | 8 | 7 | 9 |
| Typography & hierarchy (15%) | 3 | 7 | 8 | 7 | 8 | 9 | 9 | 7 | 9 |
| Brand identity & consistency (10%) | 4 | 6 | 8 | 8 | 9 | 8 | 9 | 7 | 8 |
| Product presentation (10%) | 2 | 5 | 6 | 8 | 7 | 8 | 7 | 8 | 5 |
| Mobile visual experience (10%) | 2 | 6 | 8 | 8 | 8 | n/a | 8 | 7 | 8 |
| Spacing & alignment (5%) | 3 | 6 | 9 | 6 | 8 | 9 | 8 | 6 | 9 |
| Colour & contrast (5%) | 5 | 7 | 8 | 7 | 7 | 8 | 7 | 7 | 8 |
| Motion & interactions (5%) | 4 | 6 | 7 | 6 | 7 | 8 | 6 | 6 | 7 |
| Attention to detail (5%) | 2 | 4 | 6 | 7 | 8 | 8 | 8 | 6 | 8 |
| **Weighted / 100** | **30** | **56** | **69** | **74** | **78** | **86†** | **82** | **72** | **82** |

\* "After" is scored on the rendered repo after implementation (13 Dec 2026), from the screenshots in `audit/screenshots/after/`. Product presentation and attention to detail stay at 6: the product photos show one mauve tee against five colour swatches, and bracketed copy placeholders are visible on the product page. See §9 for why it can't honestly reach 90 yet.
† Lululemon mobile could not be captured (blocked); its total is re-weighted over the other 90%.
‡ Aman is hospitality; its product score reflects shop.aman.com.
COS and Arket blocked automated access (HTTP 403) and are not scored. Nothing about them here is from memory.

**Measured inconsistencies** (objective): seven content edges, about 30 type signatures, eight background tints, three corner-radius systems, two font fallbacks, nine dead or 404 links. **Creative judgement** (subjective): photography desirability, editorial rhythm, emotional tone.

## 4. Competitor comparison: what to learn, not copy

| Site | Exceptional at | Principle for Umey |
|---|---|---|
| **Lululemon** | Calm display type: Saans 400 at 64–72px, −4% tracking, sentence case, warm near-black. Full-viewport movement video hero. Product-page story sequence after the buy box. | Set "Designed for the body. Aligned with the mind." large and *light* (Plus Jakarta Sans 400), bottom-left over a full-bleed frame. Add a calm product story after the buy box. |
| **Varley** | One art-directed world (Highlands, Land Rover, chalet), warm off-white `#F7F6F2`, square geometry everywhere, joined segmented size control, magazine gutters (4–6px). | One world, one grade. Warm off-white page. Square everything. Tight editorial gutters for imagery. |
| **Aman** | Restraint: one 25px margin and one gutter at every width, no bold anywhere, six type sizes, a constant 65px module rhythm, tinted bands instead of lines. | One margin token, few sizes, sections separated by tint (bone and sand), no shadows, slow 400–700ms fades. |
| **Alo** | Merchandising: lifestyle → product-shot swap on hover (300ms), "Shop by color" tiles with tinted caption plates, fabric education on the category page, model-size labels. | Card hover swaps to the second image. Intentions use their colour as the panel itself. Fabric story leads into the shop. |
| **Nike** | System discipline: 48px margins, 24px nav gaps, 16px gutters, one display face for campaigns. Fixed add-to-bag bar on mobile. | 48 / 32 / 20 margins. Display face only for headlines. Sticky purchase bar. |
| **Vuori** | Fit confidence next to the size chips (model height, "runs true to size", length by height). Two-tier pill filters. | Put Umey's existing Find your size inline under the size chips. Filter by intention first. |

Shared signals of premium across all six: one margin system; warm off-white or white with one dark neutral; square or near-square geometry; large type that gets lighter as it gets bigger; full-bleed imagery that is *edge to edge*, never inset on a tinted band; sticky headers; hover that reveals a second image rather than moving things around.

What Umey should *not* borrow: Vuori's popup stack, Nike's promo clutter, Lululemon's floating rounded header (it reads as an app on a smaller brand), Varley's 14px/300 text over photos.

## 5. Existing strengths (preserve)

- **The wave mark.** Distinctive, works at 28px, reads as a smile and a wave. Kept as the supplied image files; never typed.
- **The intention colour system.** Deep Navy, Grounded Brown, Feeling Still, Warm Sand and Onyx Black, each tied to a word. Genuinely ownable; no competitor has it. Promoted from a card row to the signature module.
- **Fabric macros (Made with intention).** The most cohesive images on the site: one light, one angle, the mark embossed in each weave. KEEP as imagery (still generated, so a real macro shoot should replace them; see the image briefs).
- **The copy.** "Designed for the body. Aligned with the mind.", "Where mindset meets movement", "Stay the course. / Come back to center. / Clear the noise. / Begin again. / Lock in." Short, calm, specific. Kept verbatim.
- **The repo's foundations.** A global header, a mobile menu, a real product page with sizes and Find your size, a cart with "Pairs well with", a consistent token file, and a client-approved type pairing (Plus Jakarta Sans + Inter).

## 6. Weaknesses by page

### Header and navigation (REDESIGN)
- The header exists only on the homepage, inside the hero section. It is not sticky. [H-02, H-03]
- Mobile: no menu. Icons off-screen at x = 379–418 on a 390 viewport. Document 426px wide. [H-07]
- WOMEN, MEN and UMEY WORLD link to `/`. Umey Closet is an unlabeled "◫" icon linking to a 404. [H-05, H-06]
- Butter-yellow 39px bar in 14px bold caps. [H-01]
- Repo: the header is a floating rounded pill (SaaS), with text links "Search · EN (EUR) · Account · Bag (0)". [H-04]

### Homepage hero (REDESIGN)
- A 742px landscape image beside a 538px portrait image, inset 120px left / 40px right, on a grey band. 540px tall at 1920. [HE-01]
- Headline 28px bold caps. On mobile it breaks "DESIGNED FOR THE / BODY. / ALIGNED WITH THE / MIND." [HE-02]
- A "NEW IN" stamp baked into the photo, cut in half at 1024. [HE-03]
- Two stacked white buttons; one isn't a link, the other goes to `#`. [HE-05]
- Mobile stacks image → text → image → buttons. [HE-04]

**Alternative directions considered** (all keep the line, the mark and the palette):
- **A. Full-bleed diptych (implemented).** Two 4:5 campaign frames edge to edge at viewport height. Headline 72px/400 bottom-left over a soft scrim. One primary button plus one text link. Mobile: one portrait frame at full height. *Why:* closest to how Lululemon and Varley open, and it uses the strongest available assets without upscaling them.
- **B. Framed stillness (Aman).** One landscape image or slow movement video inset by `--margin` on bone, with the headline set *below* it in a calm text block. *When:* once a real landscape campaign frame or video exists. It is the most "mind" of the three.
- **C. Typographic split.** 7/12 image + 5/12 bone panel carrying the headline at 72px and the intention words as a quiet list. *When:* if the campaign has only portrait frames.

### Find your rhythm (REFINE)
- `object-fit: contain` letterboxes 2:3 images in 3:4 frames with uneven grey bars. [R-01]
- All five tiles link to `#`. [R-02]
- Captions in Georgia 11px under caps labels. [R-03, G-01]
- Squeezed to 140px tiles at 768. [R-04]

### Product showcase (ADD)
- The homepage shows no product at all. [PS-01] With a short range, an editorial spotlight (one large image and a details panel) presents better than a grid built for twelve. No products are invented.

### Shop by Intention (REDESIGN, keep concept)
- Five equal cards with colour plates: the brand's best idea presented as a category grid. [I-01]
- 10px margin; plates inset 8px left but flush right; 10–11px text; "FEELING STILL" breaks the colour-name pattern; auto-rotating slideshow; "Explore" links go nowhere. [I-02 … I-07]

### Philosophy (REFINE)
- A sand panel inset 40px, with the image inset again. [P-01]
- One 70-word paragraph; on mobile, nine lines above the image. [P-02]
- "Explore the philosophy" goes to a 404. [P-03]

### Ritual (REFINE)
- Inset 200px; `contain` and `cover` mixed; "Save it in your Umey Closet" with no closet. [RI-01, RI-02]

### Made with intention (KEEP imagery, REFINE cards)
- Card panels in another off-white with underlined caps names; names wrap to three lines on mobile; five fabrics here, three in the repo. [F-01 … F-03]

### New to Umey (REFINE)
- Headline across the seam of two photos with a text shadow; on mobile both photos stay side by side. [J-01, M-02]

### Footer (REDESIGN)
- Three columns repeating Women / Men / The practise / Umey world. A 24px bold "Language" heading. A white "Powered by Shopify" strip under a `#1A1A1A` block. No logo, no newsletter. [FT-01 … FT-04]

### Collection (REDESIGN)
- One product in a 5-column grid under a bare "Products" title, with Availability, Price and density controls for one item. [C-01, C-02]

### Product page (REDESIGN)
- No header. Photos of a different garment. A landscape image letterboxed in a portrait frame. "Demo Product". Prop 65 warnings. No sizes. 14px price. A 14px-radius button unlike every other button. A dominant purple Shop Pay. [PD-01 … PD-06]

### Secondary interfaces (REFINE)
- Cart: recommends the item already in it; grey panel; rounded black, purple and yellow buttons. [S-01, S-02]
- Search: default template page. [S-03]
- Blog: empty. [S-04]
- 404: suggests a product marked "Sold out". [S-05]
- Contact: a pill button. [S-06]

### Motion (REFINE)
- A 0.7s opacity fade on blocks, a bounce curve (`cubic-bezier(0.34,1.56,0.64,1)`) on a hover, an auto-rotating slideshow, and colour-only hovers at 125ms. Nothing that establishes rhythm. [MO-01 … MO-04]

### Mobile (REDESIGN)
- Covered above. Each section now has its own mobile composition rather than a squeezed desktop one (see the implementation plan).

## 7. The homepage as one composition

Scroll recording: `audit/video/umey-live-home-scroll-d.mp4`, `…-m.mp4`.

**Live:** split hero → centred caps heading + 5 cards → split banner → left caps heading + 5 cards → boxed split → centred caps heading + 3 cards → left caps heading + 5 cards → black footer. Five of eight modules are "heading + row of cards". Section edges jump left and right. Light and dark barely alternate until a sudden black footer. Nothing to buy.

**Implemented rhythm:** cinematic diptych hero (image) → Find your rhythm (discovery, tiles) → Umey T-shirt spotlight (product, editorial) → Shop by Intention (signature: the whole section takes on the colour you point at) → Philosophy (intimate, type) → Ritual (process, staggered) → New to Umey (membership, navy panel) → Made with intention (detail, macro) → closing navy footer with the Wave sequence. Scale changes at every step, from full-bleed to grid to spotlight to list to offset pair. Bone and sand alternate; the two sign-up asks (Join Umey and the newsletter) are separated by the fabrics so they never sit back to back.

## 8. Prioritised recommendations

**P0, fix before showing anyone** (all done in the repo except photography and admin content):
- Global sticky header, plus a mobile header and drawer.
- Real links everywhere.
- Hero rebuilt.
- One margin.
- No letterboxing.
- Type scale and font fallbacks.
- Product spotlight on the homepage.
- Product page rebuilt: 4:5 gallery, square buy box, sizes, sticky mobile bar, fabric story (photography and copy still to come).
- Footer rebuilt.
- *Admin:* remove the Prop 65 disclosures and "Demo Product", add size variants, fix the footer menus.
- *Shoot:* real photography of the real range.

**P1, major improvement:** sentence-case display type; one off-white; square geometry; the intention signature module; philosophy and ritual compositions; collection header and grid; cart and search panels; carousel edge rules.

**P2, refinement:** motion tokens and hover crossfades; reduced motion; 404, contact and popup polish; 10–11px text minimums.

**P3, optional:** an Aman-style framed hero video once footage exists; a product-page story sequence (designed for → why you'll love it → fabric close-ups → how it's made); a subtle italic-equivalent device (Plus Jakarta Sans weight shift on the word "mind") as Umey's typographic signature.

## 9. Honest ceiling

The repo after implementation scores **69**, up from 30 live and 56 before. On structure (layout, type, spacing, colour, mobile) it now matches or beats Alo and Vuori; photography and unfinished product content hold it back. Photography carries 20% of the score and is still generated placeholders. An earlier draft of this audit estimated 73 for the "after" column. That was an arithmetic slip, corrected here.

What moves it next, scored on the same rubric:
- **A real campaign and product shoot** to `UMEY_IMAGE_BRIEFS.md`: photography 4 → 9, brand 8 → 9, product presentation 6 → 8.
- **Real product copy** (description, fit, care, delivery): attention to detail 6 → 8.

Those two together give **about 83**. Reaching 90+ also needs layout and typography at 9: the product-page story sequence, real motion footage for the hero (direction B), and a pass of refinement on the finished photography. Scores were not inflated to hit the target.

## 10. Design system

Summary below; full values in `UMEY_DESIGN_SYSTEM.md`.
- **Colour:** bone `#F7F5F1` page, sand `#ECE7E0` panels, ink `#2A2420` text, stone `#6B625B` secondary, midnight `#0A1A2A` dark surfaces. The five intention colours, used only for intentions.
- **Type:** Plus Jakarta Sans 400/500 for headlines (72 / 56 / 40 / 28 / 22) and Inter for text (18 / 16 / 14 / 12 labels). Sentence case; caps only for labels, nav and buttons.
- **Space:** 4–128 scale; margins 48 / 32 / 20; sections 128 / 96 / 64; 12-column grid.
- **Shape:** 0 radius; circles only for colour swatches; 1px lines; no shadows except open menus and drawers.
- **Motion:** 150 / 250 / 700 / 1200ms; `cubic-bezier(.23,1,.32,1)`; no bounce, no auto-advance, no parallax; reduced motion respected.
