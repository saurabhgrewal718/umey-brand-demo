# umey.world: branded clickable demo (React)

Built from the branded mockups and wireframes. Logo, palette, fonts and photography come from the brand deck.
Not production code: the real build is a Shopify theme.

## Run
```
npm install
npm run dev      # http://localhost:5173  (also on your LAN, for phone demos)
```
Static build: `npm run build && npm run preview`. The build uses relative paths, so `dist/` can be hosted in any folder.

## Flow to show
Home → Shop (filters, sort, load more, editorial band) → Product (size required) → Cart (qty, remove, free-shipping bar) → Checkout (mock of Shopify's hosted checkout) → Order confirmed.
Also: Shop by colour (filters the shop), fabric pages, About, Help (FAQ topics + contact form), search, EN/NL toggle (header, footer, main buttons only), mobile menu, sticky Add to cart on mobile.
Newsletter pop-up: shows once per visitor after 8 seconds or on exit intent (Home only). Footer link "Demo: show newsletter pop-up" opens it any time.
"As seen on you": arrows scroll the carousel, "+" opens a shop-the-look card.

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
- Product names, prices, categories, the €150 free-shipping threshold: demo values in `src/data.ts`.
- Bracketed text ([Offer headline], @[username], [Article title]) is still to be written.
- Forms send nothing. Cart is kept in localStorage.
- Meditation, Journal, Account and legal pages are stub pages (not designed).

## Brand notes
- Canela (secondary typeface) is shown as Playfair Display until a web licence is available.
- Photography comes from the brand deck. Images showing other brands' logos were left out. Some remaining images are mood references or AI concepts, the "customer" photos in As seen on you are stand-ins, and most files are low resolution. Replace them with real shoot photography before launch.
- Only four real product visuals exist in the deck (tee front, tee back, flatlay set, leggings). Products 05-07 are crops of those, so some cards look similar.
- Palette tokens are in `src/styles.css` `:root`.
