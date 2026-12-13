# umey.world: branded clickable demo (React)

Built from the branded mockups and wireframes. Logo, palette, fonts and photography come from the brand deck.
Not production code: the real build is a Shopify theme.

## Run
```
npm install
npm run dev      # http://localhost:5173  (also on your LAN, for phone demos)
```
Static build: `npm run build && npm run preview`. The build uses relative paths, so `dist/` can be hosted in any folder.

## Hosting
Live at https://saurabhgrewal718.github.io/umey-brand-demo/ (GitHub Pages). Every push to `main` rebuilds and republishes the site through `.github/workflows/deploy.yml`; it takes a minute or two. The site and this repository are public.

## Flow to show
Home → Shop (filters for Women & Men, activity, intention, category, fabric, size; sort; every product shown at once) → Product (size required) → Bag (qty, remove, free-shipping bar) → Checkout (mock of Shopify's hosted checkout) → Order confirmed.
Main navigation: Women | Men | Shop by Intention | Umey World (panel: Our Philosophy, The Practice, Our Fabrics, Journal, Umey Closet). Icons: search panel, account, Umey Closet, bag.
Also: Help (FAQ topics + contact form), Shipping & Returns, Size guide, Join Umey / Sign in, EN/NL toggle (header, footer, main buttons only), mobile drawer, mobile buy bar on the product page, save to Umey Closet (bookmark on every card and product).

## Revision 3 (visual audit, December 2026)
The full audit of the live store (umey.world) and what changed here is in `audit/`:
- `UMEY_VISUAL_AUDIT.md`: findings, scores, competitor comparison.
- `UMEY_VISUAL_CHECKLIST.md`: every issue with its status.
- `UMEY_DESIGN_SYSTEM.md`: exact values.
- `UMEY_IMAGE_BRIEFS.md`: the photography to commission.
- `UMEY_IMPLEMENTATION_PLAN.md`: batches, files, remaining admin work.

What changed, in short:
- **Live content:** the repo now carries the live store's content: the five intentions (Discipline, Stability, Clarity, Reset, Focus), five fabrics, Find your rhythm activities and the homepage copy.
- **Design system:** one system everywhere: square buttons, one margin, one type scale, warm bone and midnight palette.
- **Header and footer:** a sticky header that is transparent over the hero, plus a proper mobile drawer. The Wave animation moved into the footer as its closing moment.
- **Homepage:** rebuilt in the live order. Shop by Intention is now the signature module: the section takes on the colour you point at.
- **New pages and features:** Umey Closet (`/closet`) and The Practice (`/philosophy#the-practice`), a search panel, and hover image swap on product cards.
- **Pages restyled:** collection, product page, bag, intention, fabrics, philosophy, 404.
- **Fabric loops:** each fabric in Made with intention, on the Fabrics page and on the product page is a silent 6-second loop of the fabric moving. The loops are made from the fabric stills by `scripts/make-fabric-loops.py` (needs ffmpeg). They load only near the screen, pause off-screen, and show a still for visitors who ask for reduced motion.
- **Tablet:** 601–900px has its own layouts.

## Revision 2 (client feedback round 1)
- **Typography:** headlines are Plus Jakarta Sans, text and navigation stay Inter. `/typography` (footer: "Demo: typography system") shows the system next to the logo. To try another headline face, change `--display` in `src/styles.css`.
- **Shop by Intention:** the homepage cards lead with the intention and show the colour underneath. Each card opens the shop filtered to that intention (`/shop?intention=Calm`), and the shop's Colour filter is now an Intention filter. `/intention` is the dedicated page: one section per intention with its pieces. A product opened from an intention starts in that colour.
- **Our Fabrics** (`/fabrics`): composition, properties and the reason for each fabric. "Learn about this fabric" links land on that fabric's section. Old `/fabric/...` links redirect here.
- **Our Philosophy** (`/philosophy`, was About): mission and vision separated, three core values, The Wave, "Designed with intention" (was Umey Labs). The copy is a draft for the client to review.
- **Brand section animation (home, dark blue):** when the section scrolls into view The Wave fades in, then the three messages rise in one by one. It plays once per visit and is reduced to a short fade for visitors who ask for reduced motion. Timings are in `src/styles.css` under `.slogans`.
- **Pairs well with (cart):** recommends the matching pieces for what is in the cart, in the same colour where it exists. The sets are the `pairs` field per product in `src/data.ts`.
- **Join Umey / Sign in** (`/account`): a simple register and sign-in page. "Join Umey" on the homepage opens it.
- **Newsletter pop-up (Umey Circle):** the two-column pop-up (photo left, copy right) with the client's Umey Circle copy (13 Dec): "Join Umey Circle.", three benefits, email, "Become a member". It always fits in one view: spacing tightens on short windows, and on phones the photo shrinks first. Shows once per visitor after 15 seconds of browsing or on exit intent, on any page except cart, checkout, order confirmed and account. Footer link "Demo: show newsletter pop-up" opens it any time.
- **Size guide:** `/size-guide` and the Size guide link on the product page show the size charts from `src/data.ts` (cm or inches).
- Meditation is no longer in the navigation and its stub page is removed.

## Find your size (fit guide)
Tops and bottoms show a **Find your size** button under Add to cart.
1. The shopper enters height and chest (tops) or hips (leggings) and gets their size straight away, e.g. "Your size: M. Relaxed, 12 cm room around your chest."
2. Optional: the camera (or a photo) shows a fit guide on their body: a solid outline of the best size and a dashed outline of the size they picked, with tags like "XL: +12 cm chest, +4 cm length". A too-small size sits inside their body outline, a loose one stands off it by its extra room. Tops also work sitting at a laptop (shoulders and chest in view); standing back adds the hem. Leggings need a full-length view.
3. A size table compares every size (chest, room on you, length, fit) and doubles as the size picker, with one line on why the best size wins. "Choose size" sets it on the product page.

- **Measure me (no tape measure):** a two-step camera scan, facing the camera then sideways. The body outline gives widths from the front and depths from the side; each girth is the ellipse through the two, corrected for torsos being boxier than an ellipse. Two ways to get the scale, picked automatically:
  - **Close-up (sitting at a laptop):** head and chest in view, arms raised out to the sides. The eyes are the ruler: the iris (11.7 mm across) and the distance between the pupils (about 63 mm) are nearly the same in all adults, with a small correction because the chest is a little farther from the camera than the eyes. Measures **chest** only.
  - **Full body (standing 2–3 m back):** head to feet in view, scaled by the shopper's height. Measures **chest, waist and hips**; leggings (sized on hips) need this one.
  Usually within a few cm with fitted clothes and good light; close-up is less precise. Unusual results are flagged and can't be applied without a rescan or a deliberate "Use anyway". The correction factors in `src/tryon/measure.ts` (`ROUNDNESS`, `EYES_TO_TORSO_MM`, `WEBCAM_FOV_DEG`) come from average proportions and should be tuned against tape-measure tests on real people.
- **No server, no GPU:** everything runs in the browser and nothing is uploaded. The body-tracking model (MediaPipe) loads from Google's CDN the first time.
- **cm or inches:** a switch next to the measurements (height in feet and inches). It changes only what's shown; everything is stored and calculated in cm, and the choice is remembered.
- **What's exact and what's not:** the numbers come straight from the size chart and the shopper's measurement. The outlines on camera are drawn to scale from their height, so they're approximate (a few cm).
- **Size charts:** `TEE_SIZES`, `TEE_FIT` and `LEGGINGS_SIZES` in `src/data.ts` are demo values. Replace them with the real measurements; the advice in `src/tryon/sizing.ts` follows them. `TEE_FIT` sets how roomy the tee is meant to be.
- **On a phone:** phone browsers only allow the camera over https. Run `npm run dev:phone` and open `https://<your-ip>:5173`. Accept the certificate warning, because the certificate is self-signed.

## Placeholders (say this to the client)
- Product names, prices, categories, the €150 free-shipping threshold: demo values in `src/data.ts`. The live store sells one product, the Umey T-shirt (€25). "Product 02" to "Product 07" exist only to show how the grids, filters and "Pairs well with" behave with a fuller range; the Shopify theme lists the store's real products instead.
- The colour-intention pairs (Discipline = Deep Navy, etc.), their lines, the five fabrics and the activities come from the live store (Dec 2026). The coordinated sets, the Women/Men and activity tags per product, are placeholders until the client confirms them. In the Umey Circle pop-up, confirm the programme name and its promises (early access, exclusive benefits) before launch, and write the consent line. The announcement bar uses the live offer and code (UMEY15).
- Fabric specifications and sustainability claims come from the brand deck and are not verified. The Our Fabrics page says so in a banner.
- Bracketed text ([Short product description], [Care instructions], [Delivery estimate NL/EU], [Article title], the three Practice step descriptions) is still to be written.
- Forms send nothing, and no account is created. Cart is kept in localStorage.
- Journal is an index of placeholder articles. Shipping & Returns is structure only. Legal pages are stubs.
- The three messages in the footer brand moment are not final.

## Brand notes
- Headlines: Plus Jakarta Sans, the closest match to the wordmark of the faces compared (round bowls, curved tail on the "y"). It is under the SIL Open Font Licence, so it can also be used in print and on packaging. The serif (Canela, shown as Playfair Display) is no longer used.
- The logo and The Wave are always the supplied image files, never typed in the headline font.
- **Photography is placeholder.** `src/assets/live/` holds the live store's images: campaign, activities, intentions, philosophy, ritual and fabrics. They appear AI-generated and show garments that are not in the range. The product photos (`tee-front`, `tee-back`, flatlays) come from the brand deck, are low resolution and show one mauve tee, not the five colours. Replace all of them with the shoot in `audit/UMEY_IMAGE_BRIEFS.md` before launch. The fabric loops (`fabric-*-loop.mp4`) are generated from the fabric stills, so they are placeholders too: replace them with real fabric footage (brief B6).
- The Pinterest fabric loop (`fabric-wave.gif`, rights not cleared) and the old colour textures were removed.
- Only four real product visuals exist in the deck (tee front, tee back, flatlay set, leggings). Products 05-07 are crops of those, so some cards look similar.
- Palette tokens are in `src/styles.css` `:root`.
