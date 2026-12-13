# Umey: visual improvement checklist

Source: live audit of https://umey.world on 13 Dec 2026 (Chrome via Playwright, 8 viewports, 11 pages; evidence in `audit/screenshots/live/`). Fixes are implemented in this repo, which is the master for the next Shopify theme.

**Priority:** P0 damages brand perception now · P1 major improvement · P2 refinement · P3 optional.
**Effort:** S under an hour · M a few hours · L a day or more / needs a shoot.
**Status:** `[x]` fixed in repo and verified in the browser at desktop and mobile · `[~]` partly fixed in repo, remainder needs content, photography or Shopify admin · `[ ]` open.
**Progress (13 Dec 2026, after implementation):** 81 issues · **68 fixed** in the repo and checked in the browser · **8 partly fixed** (the rest needs Shopify admin, client copy or a shoot) · **5 open**, all photography (PH-01 to PH-05).

**Where:** *Repo* = fixed in code here. *Admin* = also needs a change in Shopify admin or content when the theme is rebuilt. *Shoot* = needs real photography (see `UMEY_IMAGE_BRIEFS.md`).

Section verdicts (homepage, live): Header **REDESIGN** · Hero **REDESIGN** · Find your rhythm **REFINE** · New to Umey **REFINE** · Shop by Intention **REDESIGN** (keep the concept and colours) · Philosophy **REFINE** · Ritual **REFINE** · Made with intention **KEEP** imagery, **REFINE** cards · Product showcase **ADD** · Footer **REDESIGN** · Announcement bar **REFINE**.

---

## Global

- [x] **G-01 · P0 · All pages · Desktop+Mobile · Font fallbacks.** Find your rhythm captions render in Georgia 11px; the cart badge in Arial 9px. *Why:* a stray serif on a sans site reads as broken. *Change:* every text style uses `--display` or `--sans`; no family outside the two. *Accept:* the type census of the homepage lists only Plus Jakarta Sans and Inter. *Effort S · Repo* · Evidence: `home-1440-s01.jpg`. **Result:** Homepage census lists only Plus Jakarta Sans and Inter at 1440 and 390.
- [x] **G-02 · P0 · Home · Desktop · Headline chaos.** Six section headings, six treatments: 26px/600/+2.08px, 42/700, 28/520, 48/500/−1.68px, 22/600/−0.55px, 24/520/+0.84px. The hero headline (28px) is smaller than most section headings. *Change:* the type scale in `UMEY_DESIGN_SYSTEM.md` §2: hero 72px, display 56, H2 40, H3 28, title 22. *Accept:* every H2 on the homepage computes to 40px/400 Plus Jakarta Sans at 1440. *Effort M · Repo*. **Result:** Section H2s compute to 40px/400 at 1440 (28px at 390). Two statement headings (Philosophy, New to Umey) use the 56px display step by design.
- [x] **G-03 · P1 · All · ALL-CAPS bold headings.** *Change:* sentence case display headings; caps only for 12px labels, nav and buttons. *Ref:* Lululemon, COS, Aman set headings in sentence case. *Accept:* no heading above 14px is uppercase. *Effort S · Repo*. **Result:** All headings sentence case; caps only on 12–13px labels, nav, buttons and links.
- [~] **G-04 · P0 · All · ~30 text styles on one page.** *Change:* 14 roles in the scale; components use tokens only. *Accept:* the homepage type census returns ≤ 14 distinct font signatures. *Effort M · Repo*. **Result:** Homepage: 16 signatures at 1440 (live: 31; six families → two). Target ≤14 not met: the extra steps are deliberate (64px intention list, 24px lead, 19px fabric titles). Five key pages together: 28, including hidden mobile-only and demo text.
- [x] **G-05 · P1 · All · Seven near-identical off-whites** (`#F1F1EF #F2F0ED #F5F2EE #F4F2EF #F3EFE9 #E8E2D9 #F1F4F5`) plus white. *Change:* `--bone` page and `--sand` panel only. *Accept:* the background census shows only bone, sand, paper, midnight and intention colours. *Effort S · Repo*. **Result:** Background census on home: bone, sand, midnight, intention colours and overlay scrims only.
- [x] **G-06 · P1 · All · Three corner-radius systems.** Live: square buttons, 14px PDP buttons, pill contact button. Repo: pills, 14px header. *Change:* 0 radius everywhere; circles only for swatches. *Accept:* no `border-radius` other than 0 or 50% in `styles.css` component rules. *Effort S · Repo*. **Result:** Only circular swatches and the small count badge are rounded.
- [x] **G-07 · P1 · All · Pure black text and a `#1A1A1A` footer.** *Change:* `--ink #2A2420` text, `--midnight #0A1A2A` dark surfaces. *Effort S · Repo*.
- [x] **G-08 · P2 · All · 10–11px text on mobile and desktop.** *Change:* minimum 12px desktop, 11px labels on mobile. *Effort S · Repo*. **Result:** Badges raised to 12px; 11px only for mobile eyebrows.

## Layout and spacing

- [x] **L-01 · P0 · Home · Desktop · Seven different side margins.** Content starts at 64 (header), 120 (hero), 40 (rhythm), 122 (join banner), 10 (intention), 112 (philosophy), 200 (ritual), 40 (fabrics) px. *Change:* one `--margin` (48/32/20). *Accept:* at 1440 every section's content starts at x=48 or bleeds to 0. *Effort M · Repo* · Evidence: `home-1440-s0*.jpg`. **Result:** At 1440 every section heading starts at x=48 or the content bleeds to 0 (measured).
- [x] **L-02 · P1 · Home · Repetitive "heading + row of cards".** Five of eight sections are a heading over a row of equal cards. *Change:* the editorial rhythm in design system §7. *Effort L · Repo*. **Result:** Home rhythm: diptych → rail tiles → product spotlight → colour signature → split → staggered steps → split panel → square tiles → closing moment.
- [x] **L-03 · P1 · All · Random vertical spacing.** Section gaps measured 60–120px with no pattern. *Change:* `--section` 128/96/64. *Effort S · Repo*.
- [x] **L-04 · P2 · Repo · Pages · `/intention` overflows horizontally at 768px** (document 944px wide). *Accept:* no horizontal overflow at any of the 8 audit widths on any page. *Effort S · Repo*. **Result:** 12 pages × 8 widths: document width equals viewport everywhere.

## Header and navigation

- [x] **H-01 · P1 · All · Butter-yellow announcement bar** (`#F7E3A1`, 39px, 14px bold caps), outside the palette. *Change:* 36px `--midnight` bar, 12px Inter 500 +0.1em. *Effort S · Repo*. **Result:** Live offer and code kept ("Subscribe and get 15% off your first purchase. Use code: UMEY15"; shorter on phones), now on midnight.
- [x] **H-02 · P0 · All except home · No header.** The header is built into the homepage hero section (`ai-luxury-header` block), so collection, product, cart, search, contact, blog and 404 have no logo, navigation or bag. *Change:* one global header component. *Accept:* the header renders on every route. *Effort M · Repo (already true in repo; verify) · Admin* · Evidence: `pdp-1440-fold.jpg`, `collection-1440-full.jpg`. **Result:** Global header on every route in the repo. Admin: the rebuilt theme must use the header group, not a homepage block.
- [x] **H-03 · P0 · All · Header is not sticky.** After 600px of scroll there is no navigation or bag on screen (`home-1440-scrolled.jpg`). *Change:* sticky header; on home it starts transparent over the hero and turns solid after 40px. *Effort S · Repo*. **Result:** Sticky; transparent over the home hero, solid bone after 40px or when a panel opens.
- [x] **H-04 · P1 · Repo · Floating rounded header pill.** *Change:* full-width 72px bar with a 1px bottom line when solid. *Effort S · Repo*.
- [x] **H-05 · P1 · All · Mixed header controls.** An underlined 14px bold "SIGN IN / SIGN UP" text link sits between 16px icons; an unlabeled "◫" icon (Umey Closet) means nothing to a new visitor. *Change:* four 20px 1.5px-stroke icons (search, account, closet bookmark, bag) with aria labels and tooltips; count badge 10px. *Effort S · Repo*.
- [x] **H-06 · P0 · All · Dead navigation.** WOMEN, MEN and UMEY WORLD all link to `/`; Umey Closet and "Explore the philosophy" go to 404 pages. *Change:* real destinations: Women and Men open the shop filtered; Umey World opens a menu (Philosophy, The practice, Fabrics, Journal); Umey Closet opens a saved-pieces page. *Accept:* no `href="/"` or `href="#"` except the logo. *Effort M · Repo · Admin*. **Result:** Women/Men → /shop?for=…, Umey World → panel, Closet → /closet. Admin: matching menus, pages and collections in Shopify.
- [x] **H-07 · P0 · Mobile · No mobile menu.** At 390px the header shows logo + three nav words; search, account, closet and bag are pushed off-screen (x = 379–418) and the page scrolls sideways (document 426px wide). *Change:* 56px mobile header: menu button, centred logo, search and bag; full-height drawer. *Accept:* document width equals viewport at 360/390/430. *Effort M · Repo* · Evidence: `home-390-fold.jpg`. **Result:** Drawer verified at 390; no overflow at 360/390/430.
- [x] **H-08 · P2 · Tablet · "SIGN IN / SIGN UP" wraps to two lines at 768px.** Fixed by H-05/H-07.

## Homepage hero

- [x] **HE-01 · P0 · Desktop · Off-grid composition.** Two images of different shapes meet at an uneven seam (742px landscape + 538px portrait); the block is inset 120px on the left, 40px on the right, and sits on a grey band (`#F1F4F5`). At 1920 it fills 540 of 1080px. *Change:* full-bleed diptych of two 4:5 crops, viewport height (min 640, max 960). *Ref:* Alo and Varley open on one full-bleed campaign frame. *Accept:* hero spans 0 → viewport width, top of hero meets header, no grey band. *Effort M · Repo*. **Result:** Full-bleed diptych, 7/5 at 1440+, 2/1 below 1440 so the headline never crosses the seam (measured at 1920/1440/1280/1024/960).
- [x] **HE-02 · P0 · Desktop+Mobile · Headline too small and badly broken.** 28px bold caps on desktop; on mobile it breaks "DESIGNED FOR THE / BODY. / ALIGNED WITH THE / MIND." *Change:* "Designed for the body. Aligned with the mind." 72px / 40px display (weight 400), sentence case, `text-wrap: balance`, each sentence on its own line on desktop. *Effort S · Repo*.
- [~] **HE-03 · P0 · Desktop · "NEW IN" stamp baked into the image,** cut in half at 1024px (`home-1024-fold.jpg`) and repeated on the product page. *Change:* crop it out (object-position) and never bake badges into photography; badges are HTML. *Effort S · Repo · Shoot*. **Result:** Cropped out at every width in the repo (object-position 58%). Shoot: deliver images without baked-in badges.
- [x] **HE-04 · P1 · Mobile · Hero stacks image → giant text → image → two buttons.** *Change:* one full-height portrait image with the headline and CTA over a bottom scrim. *Effort S · Repo*.
- [x] **HE-05 · P0 · Desktop · Two stacked white buttons.** "NEW COLLECTION" is not a link but looks like a button; "EXPLORE THE COLLECTION" goes to `#`. *Change:* one primary CTA (Shop the collection) and one text link (Discover Umey World). *Effort S · Repo*. **Result:** "Explore the collection" (button) + "Discover Umey World" (link), both live destinations.
- [x] **HE-06 · P2 · Repo · Fake slideshow controls.** The repo hero shows a pause button and progress pill on a single static image. *Change:* remove. *Effort S · Repo*.

## Find your rhythm

- [x] **R-01 · P0 · Desktop · Letterboxed tiles.** `object-fit: contain` puts 2:3 and 1054×1492 images in 3:4 frames, leaving grey bars of different widths per tile. *Change:* `cover` with per-image focal points; one 3:4 ratio. *Effort S · Repo* · Evidence: `home-1440-s01.jpg`.
- [x] **R-02 · P0 · All · Every tile links to `#`.** *Change:* each opens the shop filtered by activity. *Effort S · Repo · Admin*. **Result:** Admin: activity tags or collections in Shopify.
- [x] **R-03 · P1 · All · Labels below the image in 15px caps + 11px Georgia.** *Change:* label inside the tile, bottom-left over a scrim: activity in title style (22px display), caption in 14px Inter. *Effort S · Repo*.
- [x] **R-04 · P1 · Tablet · Five tiles squeezed to 140px at 768.** *Change:* horizontal scroll with edge preview below 1100px. *Effort S · Repo*. **Result:** Rail below 1100px; 40% tiles on tablet, 78% on phones.
- [x] **R-05 · P2 · All · Centred caps heading with 2px tracking.** *Change:* left-aligned H2 + one-line intro, matching every other section. *Effort S · Repo*. **Result:** Left-aligned H2 with a Shop All link. No extra intro line was invented.

## Product showcase (missing)

- [x] **PS-01 · P0 · Home · No product anywhere on the homepage.** The store's only product never appears; a visitor cannot buy from home. *Change:* "The Umey Tee" spotlight: large editorial product image (7 cols) and a details panel (name, price, colour swatches, short story, Shop the tee), followed by a short "complete the look" row. *Ref:* Varley and Vuori feature a hero product editorially when the range is small. No invented products. *Effort M · Repo*. **Result:** Umey T-shirt spotlight: two 4:5 images, price, five intention swatches, Shop the T-shirt. The "complete the look" row was dropped: it would only show placeholder products.

## Shop by Intention

- [x] **I-01 · P1 · Desktop · Concept is strong, execution is generic.** Five equal photo cards with colour blocks: the most ownable idea on the site looks like a category grid. *Change:* signature module: the five intention words set large as a list; hovering, focusing or tapping one tints the panel in its colour, crossfades the image (700ms) and shows its line and CTA. *Effort M · Repo*. **Result:** Hover, focus or click tints the whole section and crossfades the image (700ms). Mobile: a rail of colour panels.
- [x] **I-02 · P0 · Desktop · 10px side margin,** heading at x=10, cards touching the viewport edge. Fixed by L-01.
- [x] **I-03 · P1 · All · Colour panels misaligned:** inset 8px from the card's left edge but flush right. *Fixed by I-01.*
- [x] **I-04 · P0 · All · Text at 10–11px** (colour name 10px caps, line 11px, link 10px). *Change:* title 22–40px, line 16px, link 13px. *Effort S · Repo*.
- [~] **I-05 · P1 · All · "FEELING STILL" breaks the naming pattern** (others are colour names: Deep Navy, Grounded Brown, Warm Sand, Onyx Black). *Change:* show the colour name as-is but label it consistently ("Colour: Feeling Still"); flag naming to the client. *Effort S · Repo · Admin*. **Result:** Shown consistently as "Colour: Feeling Still". Naming flagged to the client (Admin).
- [x] **I-06 · P1 · All · Auto-rotating slideshow with a "Pause slideshow" link.** *Change:* no auto-advance; user-driven selection. *Effort S · Repo*.
- [x] **I-07 · P0 · All · "Explore …" links go nowhere.** *Change:* each opens the shop filtered by that intention. *Effort S · Repo*.

## Philosophy

- [x] **P-01 · P1 · Desktop · Boxed in a sand panel inset 40px** with the image inset again; panel-in-page-in-panel. *Change:* edge-to-edge sand band, image 5 cols offset, copy 5 cols. *Effort S · Repo*. **Result:** No panel: image 5 cols, copy 5 cols, on the page background.
- [x] **P-02 · P1 · All · One 70-word paragraph.** *Change:* lead line in Body L, one 35-word paragraph, a text link. Copy kept from the live site, split, not rewritten. *Effort S · Repo*. **Result:** Live copy kept word for word, split into a lead and a paragraph.
- [x] **P-03 · P0 · All · "Explore the philosophy" goes to a 404.** *Change:* links to `/philosophy`. *Effort S · Repo*.

## Ritual (A ritual behind every piece)

- [x] **RI-01 · P1 · Desktop · Inset 200px; images mix `contain` and `cover`.** *Change:* full grid width; all `cover` 4:5; middle step offset 64px down (controlled asymmetry); large 01/02/03 numerals. *Effort S · Repo*. **Result:** Middle step offset 96px; tablet keeps three columns, phones a compact list.
- [x] **RI-02 · P1 · All · "Save it in your Umey Closet" with no Umey Closet.** *Change:* closet page and save buttons (see H-06). *Effort M · Repo*. **Result:** Save buttons on cards and the product page; /closet with an empty state.

## Made with intention (fabrics)

- [x] **F-01 · P2 · Desktop · Card text panels in yet another off-white with underlined caps names.** Imagery is the most cohesive set on the site (KEEP). *Change:* 1:1 macros, name in title style, one-liner in 14px, no panel. *Effort S · Repo*. **Result:** Done. Added on 13 Dec at the client's request: each macro is now a 6-second loop of the fabric moving (2.1 MB for all five, close to the 1.8 MB of the five stills they replace). Loops load only near the screen, pause off-screen, and fall back to a still under reduced motion.
- [x] **F-02 · P1 · Mobile · "RECYCLED MICROFIBER 4-WAY" wraps to 2–3 lines.** Fixed by sentence case + title style.
- [x] **F-03 · P1 · All · Five fabrics on the home, three fabrics in the repo `/fabrics` page.** *Change:* one fabric list in `src/data.ts` used everywhere; unverified specifications flagged. *Effort S · Repo · Admin*. **Result:** Five fabrics in src/data.ts, used on home, /fabrics, product pages and filters. Specifications still flagged as unverified.

## New to Umey

- [x] **J-01 · P1 · Desktop · Headline straddles the seam between two photos** with a text shadow; inset 122px. *Change:* image (left half) + midnight panel (right half) with headline, one benefit line and Join Umey. *Effort S · Repo*. **Result:** Image + midnight panel; stacked on phones, two halves on tablet.

## Footer

- [x] **FT-01 · P0 · All · The same four links three times** under "Information", "My Account" and "Customer Service" (Women, Men, The practise, Umey world). *Change:* real columns: Shop, Umey World, Help, Legal. *Effort S · Repo · Admin* · Evidence: `home-1440-footer.jpg`, `pdp-390-full.jpg`. **Result:** Columns: Shop, Umey World, Help, plus a legal row.
- [~] **FT-02 · P1 · All · Typo "The practise"** (verb) for "The practice" (noun). *Effort S · Admin*. **Result:** Fixed in the repo ("The Practice"). Admin: fix the live menu.
- [x] **FT-03 · P1 · All · No logo, no newsletter, no brand moment;** a white "Powered by Shopify" strip follows the dark footer. *Change:* midnight closing moment: the Wave + three messages (repo animation), newsletter, links, legal row in the same colour. *Effort M · Repo*. **Result:** Wave and three messages reveal once, then newsletter, links and legal on midnight.
- [x] **FT-04 · P2 · All · "Language: English" set in 24px bold,** larger than the column headings. Fixed by FT-03.

## Collection

- [x] **C-01 · P0 · Desktop · One product in a 5-column grid,** 80% empty row, under a bare "Products" title (`collection-1440-full.jpg`). *Change:* editorial collection header (title, one line, count), 4-column grid that starts with an editorial tile when the range is short. *Effort M · Repo*. **Result:** Editorial header, 4-column grid with one editorial tile (the intention or the fabric story), empty state with two routes.
- [x] **C-02 · P1 · All · Filters for a one-item collection** (Availability, Price, grid density toggle). *Change:* quiet text filters (Category, For, Intention, Activity, Sort); hide density toggle. *Effort S · Repo*. **Result:** Women & Men, Activity, Intention, Category, Fabric, Size, Sort, Clear all.

## Product detail page

- [~] **PD-01 · P0 · Desktop+Mobile · Product photos are not the product.** "Umey T shirt" shows a yellow jacket and skirt. *Change (repo):* the tee uses tee photography; *Shoot:* front, back, detail, on-model. *Effort S Repo / L Shoot*. **Result:** Repo uses tee photography, but the photos show one mauve tee while the swatches offer five colours. Shoot: front, back, detail and on-model per colour.
- [~] **PD-02 · P0 · All · Shopify demo content:** description "Umey T shirt Demo Product", "Disclosures: Prop 65 Alcohol Warning / Cancer and Reproductive Harm Warning" with yellow warning icons. *Change:* real description, fabric, fit, care accordions (repo already has the structure). *Effort S · Admin*. **Result:** Accordion structure in place with marked placeholders. Admin: real copy, remove the Prop 65 blocks.
- [x] **PD-03 · P0 · Desktop · Landscape image letterboxed in a portrait frame** (466×271 in 440×550, white bars). *Change:* all gallery images 4:5 cover; two-column stacked gallery. *Effort S · Repo*. **Result:** Two-column 4:5 gallery, even number of frames; swipe rail with a counter on mobile.
- [x] **PD-04 · P1 · All · Price 14px, title 32px bold Inter, add-to-cart radius 14px** vs square elsewhere; purple Shop Pay button dominates. *Change:* title 28px display, price 20px, add to bag 56px full-width square midnight; express checkout below, visually secondary. *Effort S · Repo · Admin (Shop Pay styling)*. **Result:** Title 28px display, price 20px, Add to bag 56px square midnight. Admin: Shop Pay styling.
- [~] **PD-05 · P0 · All · No size selector on a T-shirt.** *Change:* size chips XS–XL + size guide + Find your size (repo already has these). *Effort S · Admin (variants)*. **Result:** Repo has XS–XL, size guide and Find your size. Admin: create variants.
- [x] **PD-06 · P1 · Mobile · No sticky purchase bar.** *Change:* sticky bar with price + Add to bag (repo has it; restyle). *Effort S · Repo*. **Result:** Fixed bar slides in only after the main Add to bag button scrolls away (verified at 390).

## Secondary interfaces

- [x] **S-01 · P1 · Cart · "You may also like" recommends the item already in the cart.** *Change:* "Pairs well with" from complementary products (repo has it). *Effort S · Repo · Admin*. **Result:** Admin: complementary products in Search & Discovery.
- [x] **S-02 · P1 · Cart · Grey summary panel, rounded black, purple and yellow buttons.** *Change:* sand summary, square midnight Check out; express buttons in a quieter row. *Effort S · Repo*.
- [x] **S-03 · P1 · Search · Default template page; the repo uses a tiny inline field.** *Change:* full-width search panel under the header with suggestions. *Effort M · Repo*. **Result:** Full-width panel under the header: large input, shortcuts, live product results.
- [~] **S-04 · P1 · Blog · "News" page is empty.** *Change:* hide from navigation until there are posts; repo Journal keeps placeholder cards clearly marked. *Effort S · Admin*. **Result:** Repo Journal keeps marked placeholder cards. Admin: hide the empty blog.
- [x] **S-05 · P2 · 404 · Recommends a product with a "Sold out" badge** while the PDP sells it. *Change:* on-brand 404 with the Wave and two routes (Shop, Umey World). *Effort S · Repo*.
- [x] **S-06 · P2 · Contact · Pill submit button and default form.** *Change:* inputs and button from the system. *Effort S · Repo*.
- [x] **S-07 · P2 · Repo · Newsletter popup uses a 48px round close button with a border** on a 1100px modal. *Change:* square 44px icon button, 960px modal. *Effort S · Repo*. **Result:** Square 44px close button. On 13 Dec the copy changed to the client's Umey Circle text (headline, three benefits, "Become a member", closing line), keeping the two-column layout and photo. It fits in one view without scrolling at 12 sizes from 1920 × 1080 to 360 × 640, in English and Dutch: spacing follows the window height, and on phones the photo gives up height first. Focus moves to the close button on open.

## Photography (detail in `UMEY_IMAGE_BRIEFS.md`)

- [ ] **PH-01 · P0 · All · Lifestyle and product imagery appears AI-generated.** Files are named `ChatGPT_Image_23_sep._2026_…`, most are 1024×1536 (a common generator size), and two are named "…no-heart…". *Why:* if shoppers notice, trust goes; generated faces may resemble real people. *Change:* a real campaign shoot; until then, images are labelled placeholders. *Effort L · Shoot*.
- [ ] **PH-02 · P0 · All · The garments shown are not in the range** (yellow jacket set, pink tennis dress, navy sets, brown hoodie). The only product is a T-shirt. *Change:* shoot the actual range; never show garments that can't be bought. *Effort L · Shoot*.
- [ ] **PH-03 · P1 · All · No single art direction:** private jet, yacht, jeep, palm street, mountain lake, beach, tennis courts, marble bathroom. *Change:* one world (see brief), one light, one grade. *Effort L · Shoot*.
- [ ] **PH-04 · P1 · All · The logo is drawn differently in different images** (smile, "V", bird-like marks). *Change:* real garments with the real mark. *Effort L · Shoot*.
- [ ] **PH-05 · P1 · Desktop · Resolution ceiling 1644px;** a full-bleed half at 1920 on a 2× screen needs 1920px+. *Change:* deliver 3000px long edge. *Effort L · Shoot*.

## Motion

- [x] **MO-01 · P2 · All · Generic 0.7s opacity fade on blocks;** content can appear blank on fast scroll. *Change:* no blanket fades; reveal only hero image (once) and intention crossfades. *Effort S · Repo*. **Result:** No blanket fades. Motion: hero settle (once), intention crossfade, card image swap, footer reveal.
- [x] **MO-02 · P2 · All · Overshoot easing `cubic-bezier(0.34,1.56,0.64,1)` (bounce)** on a hover transform. *Change:* `--ease-out`. *Effort S · Repo*.
- [x] **MO-03 · P2 · All · Hover states are colour-only (125ms ease-in-out).** *Change:* product card second-image crossfade 700ms; nav underline 150ms; button fill 150ms. *Effort S · Repo*.
- [x] **MO-04 · P2 · All · Reduced motion.** *Change:* all transforms off; 150ms opacity. *Effort S · Repo*. **Result:** Transforms off, short fades only.

## Mobile

- [x] **M-01 · P0 · Horizontal overflow on the homepage** (426px document at 390). Fixed by H-07.
- [x] **M-02 · P1 · "New to Umey" keeps two side-by-side photos at 390px** with the headline across both. Fixed by J-01 (single image on mobile).
- [x] **M-03 · P1 · Philosophy stacks a 9-line paragraph above the image.** Fixed by P-02. **Result:** Image first, then the lead and paragraph.
- [x] **M-04 · P1 · Headline wrapping.** `text-wrap: balance` on every heading.
- [x] **M-05 · P2 · Carousels have no edge preview consistency** (rhythm 1.4, intention 1.1, fabrics 1.6 visible). *Change:* one rule: 1.25 cards visible, 20px margins, snap. *Effort S · Repo*. **Result:** Phones: 78–82% cards. Tablet: 40–46%.
