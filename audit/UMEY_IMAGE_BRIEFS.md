# Umey: photography audit and creative briefs

## 1. What we found

Every lifestyle and product image on the live store was inspected at original size (contact sheet: `audit/screenshots/live/image-contact-sheet.jpg`, close-ups: `image-zoom-hands.jpg`).

- **Provenance.** Two files are named `ChatGPT_Image_23_sep._2026_19_29_26.png` and `…19_35_07.png`. These are the hero *and* both product photos. Most others are exactly 1024×1536, 1122×1402, 1448×1086 or 1254×1254, common image-generator output sizes. Two are named `…-no-heart…`, which suggests a mark was edited out. The repo README already lists some brand-deck images as "AI concepts". **Treat all current lifestyle, product and fabric imagery as generated** until the client confirms otherwise.
- **Technical quality.** Hands, props and anatomy hold up at web size: no obvious artefacts in the close-ups. Sharpness and lighting are clean. This is not a "bad pixels" problem.
- **The real problems:**
  1. The garments shown are not in the range. The store sells one T-shirt; the images show a yellow jacket set, navy sets, a pink tennis dress, a brown hoodie set, a light-blue bra and more.
  2. The brand mark is drawn differently from image to image: smile, "V", bird-like shapes.
  3. There is no single world: palm street, jeep, private jet, yacht, mountain lake, beach, tennis courts, marble bathroom, motorbike.
  4. Resolution ceiling: 1644px long edge. A half-width hero at 1920 on a 2× display needs 1920px or more, and a full-bleed one needs 3840.
  5. Generated faces can resemble real people. That is a likeness and rights risk the brand should not carry.
- **Brand consequence.** A shopper who notices the jacket isn't for sale, or that the logo changes shape, stops trusting the T-shirt that is. Premium brands are judged first on photography; this is the 20% that decides whether the rest of the work is seen.

## 2. Status of every current image

KEEP = already excellent · RECROP = composition fixable by crop · REGRADE = colour/light fix · REPLACE = undermines the brand · ADD = missing.
"Repo use" says where the image now appears in this repo as a labelled placeholder (`src/assets/live/`).

| # | File (live) | Where (live) | Status | Reason | Repo use |
|---|---|---|---|---|---|
| 1 | ChatGPT_Image_…19_29_26 | Hero left, PDP image 2 | REPLACE | Generated; garment not in range; "NEW IN" stamp baked in; landscape forced into split | Hero left (cropped to 4:5, stamp cropped out) |
| 2 | ChatGPT_Image_…19_35_07 | Hero right, PDP image 1, collection, cart, search | REPLACE | Generated; shown as "Umey T shirt" but is a jacket and skirt | Hero right; mobile hero |
| 3 | umey-run-lifestyle | Rhythm: Run | REPLACE (RECROP meanwhile) | Generated; letterboxed live; window-frame clutter | Rhythm tile, 3:4 cover |
| 4 | umey-court-sports-lifestyle | Rhythm: Court Sports | REPLACE | Generated; yellow set not in range | Rhythm tile |
| 5 | umey-yoga-lifestyle | Rhythm: Yoga | REPLACE | Generated; strongest of the five for pose and light | Rhythm tile |
| 6 | umey-lounge-lifestyle | Rhythm: Lounge | REPLACE | Generated; studio grey breaks the outdoor set | Rhythm tile |
| 7 | umey-train-lifestyle | Rhythm: Train | REPLACE | Generated; saturated pool blue fights the palette | Rhythm tile |
| 8 | umey-banner-left | New to Umey | REPLACE (REGRADE meanwhile) | Generated; strong navy story; warm the blue court | Join panel image |
| 9 | umey-banner-right | New to Umey | REPLACE | Generated; lake scene off-world | Not used |
| 10–19 | umey-{deep-navy,grounded-brown,feeling-still,warm-sand,onyx-black}-{woman,man} | Shop by Intention slideshow | REPLACE | Generated; settings jump (jet, yacht, beach, court, motorbike); the idea needs the *colour* to lead, not the location | Intention panel images (woman set; man set kept for Men) |
| 20 | umey-brand-philosophy | Philosophy | REPLACE | Generated; the bottle and pose read as a product ad, not philosophy | Philosophy image |
| 21–23 | umey-practice-step1/2/3 | Ritual | REPLACE | Generated; step 2 "noheart"; pink tennis set off-palette | Ritual steps |
| 24–28 | umey-{cotton-air,microfiber4way,vita-blue,ecovero-brown,bamboo-terry} | Made with intention | KEEP as interim, REPLACE with real macros | Cohesive and on-brand, but generated: fabric texture must be real to be believed | Fabric tiles and the fabrics page |
| — | Repo `tee-front.jpg`, `tee-back.jpg` (brand deck) | Repo product images | KEEP until shoot | Real tee photography, low resolution (410 and 560px wide) | Tee product, spotlight |
| — | Repo `hero-flatlay.jpg`, `wave-lounge.jpg`, `spa-pool.jpg`, `flatlay-set.jpg` | Repo editorial | REPLACE (they define the world, below) | Mood references; 1159px and below | Philosophy page, account, popup |
| — | Repo `colour-*.jpg` textures | Repo intention cards | REMOVED from homepage | Water, sand and marble textures say nothing about clothing | Intention page backdrop only |

## 3. One world: art direction for every shoot

**"The hour before the day."** A sunlit stone sanctuary in early morning: limestone and lime plaster, a still courtyard pool, linen, olive and palm shadow. The brand deck already points here (the wave lounger, the spa pool, the stone flat-lay); this direction makes it the only world.

| | Direction |
|---|---|
| Location family | One retreat house plus its terrace, courtyard pool and a plaster movement studio. Mediterranean or Dutch coastal light. No vehicles, jets, yachts, city skylines or tennis clubs. |
| Light | Low morning sun (07:00–09:00) or bright overcast. Long soft shadows; never midday glare. One key light direction per set-up. |
| Grade | Warm neutral. Whites to bone (`#F7F5F1`), blacks lifted to `#1A1714`, saturation −15%, skin true, greens muted toward olive. One LUT for everything. |
| Casting | Real movers (yoga teachers, runners, dancers), 25–55, a mix of ethnicities and body types. Natural skin, visible texture. Expressions inward rather than "for camera". |
| Wardrobe | Only pieces from the actual range, in the five intention colours. Each look stays in one intention colour family. The logo appears as produced, never added in post. |
| Movement | Breath and transition: the second after a stretch, a walk out of the water, a seated pause. Never peak-action sport. |
| Coverage per look | Full length 4:5 · three-quarter 4:5 · detail (fabric, waistband, mark) 1:1 · landscape 16:9 with negative space on the left third for type. |
| Resolution | 3000px minimum long edge; deliver a 4:5 crop and a 9:16 crop for every hero frame. |

## 4. Briefs by placement

### B1 · Homepage hero (diptych) · REPLACE #1, #2
- **Subject:** one mover, two frames from the same moment. Left: full length, walking toward camera along a limestone terrace. Right: three-quarter, seated on the pool edge, looking down.
- **Wardrobe:** the hero set of the season in Deep Navy (Discipline). Tee or top plus legging or short, from the actual range.
- **Environment / background:** limestone terrace and plaster wall. The pool appears only as reflected light.
- **Camera:** eye level, 50mm (left) and 85mm (right); f/2.8. The two frames share a horizon line so the seam aligns.
- **Light:** low sun from frame right, warm rim on the hair.
- **Composition:** subject in the right two-thirds of each frame. The bottom 30% of the left frame is calm (stone) for the headline.
- **Grade:** world LUT. **Tone:** quiet confidence.
- **Ratios:** two 4:5 frames side by side (desktop, each about 960×1200 shown; deliver 2400×3000). Mobile: the right frame as 9:16 (1440×2560), subject centred, top 15% clear for the header.
- **Placement:** `Home › Hero`. Headline bottom-left over the left frame; scrim from the bottom at 55% height.

### B2 · Find your rhythm: Run, Court, Yoga, Lounge, Train · REPLACE #3–#7
- **Subject:** one mover per activity, same location family. Run: terrace steps at dawn. Court: an empty clay or stone court in the same grounds (no club branding). Yoga: plaster studio, side light. Lounge: linen daybed. Train: courtyard with a single kettlebell or band.
- **Wardrobe:** one intention colour per tile, so the row reads as the palette: Run Deep Navy, Court Feeling Still, Yoga Warm Sand, Lounge Grounded Brown, Train Onyx Black.
- **Camera:** same height (waist), same 50mm, subject centred, full length with 10% head room.
- **Light / grade:** world.
- **Ratio:** 3:4, 1800×2400. The bottom 25% stays calm for the label.
- **Placement:** `Home › Find your rhythm`; reused on the shop's activity filter header.

### B3 · Shop by Intention: five colour portraits · REPLACE #10–#19
- **Subject:** a single figure, still, in a seamless set painted to the intention colour (painted plaster wall plus floor sweep). The colour *is* the location: Deep Navy, Grounded Brown, Feeling Still, Warm Sand, Onyx Black.
- **Wardrobe:** head-to-toe in the same colour (tonal dressing), from the range.
- **Camera:** 85mm, three-quarter length, eye level; identical framing for all five so the crossfade reads as one figure changing colour.
- **Light:** one large soft source from frame left; identical across all five.
- **Composition:** figure in the right half; left half empty wall (the panel's text sits there on mobile).
- **Grade:** match each wall to its hex within ΔE 3.
- **Ratios:** 4:5 (2400×3000) and 9:16 for mobile.
- **Tone:** each pose carries its word. Discipline: upright, walking. Stability: grounded seated. Clarity: eyes closed, chin lifted. Reset: mid-exhale stretch. Focus: still, direct gaze.
- **Placement:** `Home › Shop by Intention` panel image; `/intention` page sections; the shop's intention filter.
- Shoot a men's set with identical framing for the Men filter.

### B4 · Philosophy · REPLACE #20
- **Subject:** hands and forearms resting on knees, seated on stone, the sleeve hem and fabric visible. No face. Optional second frame: the same figure from behind, looking at still water.
- **Wardrobe:** Warm Sand.
- **Camera:** 85mm, slightly above.
- **Light:** soft morning.
- **Ratio:** 4:5, 2400×3000.
- **Tone:** stillness before movement.
- **Placement:** `Home › Philosophy`, `/philosophy` intro.

### B5 · Ritual: three steps · REPLACE #21–#23
1. "Choose your goal": a hand writing one word in a linen notebook on stone.
2. "Set your intention": the same person dressing, pulling on the top, in plaster-wall light.
3. "Save it in your Umey Closet": phone in hand showing the saved piece, folded garment beside it.

- **Ratio:** 4:5 each, identical light and grade so the three read as a sequence.
- **Placement:** `Home › Ritual`, `/philosophy#the-practice`.

### B6 · Fabric macros · REPLACE #24–#28 (keep current until shot)
- **Subject:** real fabric swatches of Cotton Air, Recycled Microfiber 4-Way, VITA 390, Ecovero Lenzing and Bamboo Cotton French Terry. One soft fold, with the embroidered or heat-transferred mark as produced.
- **Camera:** 100mm macro, raking light at 15° to show the weave.
- **Background:** the fabric fills the frame.
- **Ratio:** 1:1, 2400×2400; plus one stretch frame per stretch fabric (4:5) showing recovery.
- **Motion (added 13 Dec, client request):** one seamless 6–8 second loop per fabric, the same swatch and light as the still. The fabric moves slowly: air from below or a slow hand pull out of frame, shot at 100–120 fps and slowed down, locked-off camera. Deliver 1:1 1080×1080 H.264 MP4, no audio, plus the first frame as a JPG. Each loop must stay under about 600 KB.
- **Placement:** `Home › Made with intention`, `/fabrics`, the product page fabric band.
- **Interim:** the repo animates the current stills (`scripts/make-fabric-loops.py`). Replace those loops when the footage exists; file names and code stay the same.

### B7 · Product photography: the Umey Tee and every future piece · ADD (critical)
- **Per colour:** front and back on-model (4:5, 2400×3000, bone `#F7F5F1` seamless, 85mm, chest height); a detail of the neck label and mark (1:1); a flat lay on linen (4:5); one lifestyle frame from B1/B2 in the same piece.
- **Model card:** "Model is 1.78 m and wears M", shown on the product page.
- **Consistency:** same distance, height and light for every product so grids line up; the second image is always the back, which drives the card hover swap.
- **Placement:** product cards, PDP gallery, cart, search, Spotlight.

### B8 · New to Umey (membership) · REPLACE #8/#9
- **Subject:** two people mid-laugh walking out of the courtyard pool gate, wrapped in towels over Umey pieces. Warmth and belonging, not exclusivity.
- **Ratio:** 4:5 (desktop half panel) and 4:5 mobile.
- **Placement:** `Home › New to Umey`.

### B9 · Optional: hero motion (direction B)
- 12–20 s seamless loop: a slow standing forward fold on the terrace, camera locked off, wind in linen.
- **Format:** 16:9 4K and 9:16 for mobile; delivered silent; H.264 under 6 MB plus WebM; poster frame from the loop.
- **Placement:** `Home › Hero` (framed variant).

## 5. Interim rules (until the shoot)

- Generated images stay labelled as placeholders in the README and are never used on the product page for a different garment.
- Crops are set per image (`object-position`) in `src/data.ts`; no image is letterboxed.
- No badge or text is baked into an image; badges are HTML.
- The tee uses the brand-deck tee photographs, which show the actual tee.
