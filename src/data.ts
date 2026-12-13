import { img } from "./images";

// Product names, prices and categories below are DEMO placeholders. Replace with Shopify data later.
export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  fabric: string;
  colours: string[];
  sizes: string[];
  badge?: string;
  alt: string;
  images: string[];
  // Ids of the pieces this one is made to be worn with (the coordinated set). Drives "Pairs well with" in the cart.
  pairs: string[];
  tryOn?: TryOnKind;
  // Who the piece is for and which activities it suits: DEMO values until the client tags the range in Shopify.
  for: ("Women" | "Men")[];
  activities: string[];
};

// Virtual try-on: the garment is drawn on the user's body from its size chart, live in the browser.
export type TryOnKind = "tee" | "leggings";
const TRY_ON_BY_CATEGORY: Record<string, TryOnKind> = { Tops: "tee", Bottoms: "leggings" };

// Size charts in cm. DEMO values: replace with the real ones from the tech packs.
// Tee: half chest (flat), shoulder seam to seam, length from the shoulder at the neck, sleeve length, sleeve opening (flat).
export type TeeSize = { chest: number; shoulder: number; length: number; sleeve: number; sleeveOpening: number };
export const TEE_SIZES: Record<string, TeeSize> = {
  XS: { chest: 50, shoulder: 46, length: 66, sleeve: 20, sleeveOpening: 17 },
  S: { chest: 53, shoulder: 48, length: 68, sleeve: 21, sleeveOpening: 18 },
  M: { chest: 56, shoulder: 50, length: 70, sleeve: 22, sleeveOpening: 19 },
  L: { chest: 59, shoulder: 52, length: 72, sleeve: 23, sleeveOpening: 20 },
  XL: { chest: 62, shoulder: 54, length: 74, sleeve: 24, sleeveOpening: 21 },
};
// How the tee is cut: room between your chest and the tee, all the way round. A relaxed cut wants ~14 cm.
export const TEE_FIT = { minEase: 6, idealEase: 14 };
// Leggings: circumferences as worn, and inseam. `hip` is also the hip measurement each size is made for.
export type LeggingsSize = { waist: number; hip: number; thigh: number; knee: number; ankle: number; inseam: number };
export const LEGGINGS_SIZES: Record<string, LeggingsSize> = {
  XS: { waist: 58, hip: 82, thigh: 46, knee: 31, ankle: 19, inseam: 66 },
  S: { waist: 62, hip: 88, thigh: 49, knee: 32.5, ankle: 20, inseam: 67 },
  M: { waist: 66, hip: 94, thigh: 52, knee: 34, ankle: 21, inseam: 68 },
  L: { waist: 72, hip: 100, thigh: 55, knee: 35.5, ankle: 22, inseam: 69 },
  XL: { waist: 78, hip: 106, thigh: 58, knee: 37, ankle: 23, inseam: 70 },
};

// DEMO activity tags per category, until the range is tagged in Shopify.
const ACTIVITIES_BY_CATEGORY: Record<string, string[]> = { Tops: ["Run", "Court Sports", "Yoga", "Train", "Lounge"], Bottoms: ["Run", "Yoga", "Train", "Court Sports"], Sets: ["Lounge", "Yoga"] };

export const SIZES = ["XS", "S", "M", "L", "XL"];
export const FREE_SHIPPING_THRESHOLD = 150; // placeholder, confirm with client

// Shop by Intention: each colour carries an intention (`word`) and a line. Names, hex values and lines come from the live store
// (umey.world, Dec 2026). `img`/`imgMen` are live-store placeholders (see images.ts); `pos` is the focal point for cover crops.
export const COLOURS = [
  { name: "Deep Navy", word: "Discipline", line: "Stay the course.", bg: "#22364A", fg: "#F7F5F1", img: img.intDisciplineW, imgMen: img.intDisciplineM, pos: "50% 35%", alt: "Woman in a deep navy sweatshirt and trousers walking with two holdalls" },
  { name: "Grounded Brown", word: "Stability", line: "Come back to center.", bg: "#4B3432", fg: "#F7F5F1", img: img.intStabilityW, imgMen: img.intStabilityM, pos: "50% 30%", alt: "Woman in a brown top and trousers standing on a boat deck" },
  { name: "Feeling Still", word: "Clarity", line: "Clear the noise.", bg: "#C9D8F3", fg: "#0A1A2A", img: img.intClarityW, imgMen: img.intClarityM, pos: "50% 25%", alt: "Woman in a light blue sports bra with her hands behind her head" },
  { name: "Warm Sand", word: "Reset", line: "Begin again.", bg: "#D8CABC", fg: "#2A2420", img: img.intResetW, imgMen: img.intResetM, pos: "50% 25%", alt: "Woman in a warm sand top on a court above the city" },
  { name: "Onyx Black", word: "Focus", line: "Lock in.", bg: "#111111", fg: "#F7F5F1", img: img.intFocusW, imgMen: img.intFocusM, pos: "50% 30%", alt: "Woman in black shorts pulling on a black jacket" },
];
export const COLOUR_HEX: Record<string, string> = Object.fromEntries(COLOURS.map((c) => [c.name, c.bg]));
export const COLOUR_WORD: Record<string, string> = Object.fromEntries(COLOURS.map((c) => [c.name, c.word]));
export const intentionByWord = (word: string) => COLOURS.find((c) => c.word.toLowerCase() === word.toLowerCase());

// The five fabrics on the live store. One-liners come from umey.world; compositions and properties carried over from the brand deck
// where the fabric matches. NOTHING here is verified: confirm every specification and claim before launch.
export const FABRICS = [
  {
    slug: "cotton-air",
    name: "Cotton Air",
    text: "Soft. Breathable. Everyday.",
    composition: "[Composition to be confirmed]",
    properties: ["Soft hand feel", "Breathable", "Made for every day"],
    why: "A light, breathable cotton for the hours you spend living in your clothes, not only training in them.",
    img: img.fabricCottonAir,
    loop: img.loopCottonAir,
    still: img.stillCottonAir,
    alt: "Macro of soft beige cotton with the umey wave mark",
  },
  {
    slug: "recycled-microfiber-4-way",
    name: "Recycled Microfiber 4-Way",
    text: "Lightweight. Flexible. Made to move.",
    composition: "86% recycled polyester, 14% elastane",
    properties: ["Four-way stretch, built for movement", "Recycled polyester"],
    why: "Sourced with responsibility. It reduces CO2 compared with virgin polyester.",
    img: img.fabricMicrofiber,
    loop: img.loopMicrofiber,
    still: img.stillMicrofiber,
    alt: "Macro of deep navy microfiber with the umey wave mark",
  },
  {
    slug: "vita-390",
    name: "VITA 390",
    text: "Smooth. Supportive. Sculpting.",
    composition: "78% recycled polyamide, 22% Lycra Xtra Life (to be confirmed for VITA 390)",
    properties: ["Recycled from post-consumer waste, fishing nets and industrial scraps", "Lycra Xtra Life: the elasticity holds 10x longer"],
    why: "A fabric that keeps its stretch is a fabric you replace less often. Less waste, more performance.",
    img: img.fabricVita390,
    loop: img.loopVita390,
    still: img.stillVita390,
    alt: "Macro of light blue performance fabric with the umey wave mark",
  },
  {
    slug: "ecovero-lenzing",
    name: "Ecovero Lenzing",
    text: "Soft drape. Light feel.",
    composition: "[Composition to be confirmed]",
    properties: ["Soft drape", "Light on the skin"],
    why: "Chosen for the way it falls and moves, for the pieces you wear before and after.",
    img: img.fabricEcovero,
    loop: img.loopEcovero,
    still: img.stillEcovero,
    alt: "Macro of brown drapey fabric with the umey wave mark",
  },
  {
    slug: "bamboo-cotton-french-terry",
    name: "Bamboo Cotton French Terry",
    text: "Soft structure. Everyday comfort.",
    composition: "[Composition to be confirmed]",
    properties: ["Naturally thermoregulating", "Breathable", "Bamboo grown without pesticides"],
    why: "Bamboo is the most intentional natural fibre we know, and the foundation of the collection.",
    img: img.fabricBambooTerry,
    loop: img.loopBambooTerry,
    still: img.stillBambooTerry,
    alt: "Macro of taupe French terry with the umey wave mark",
  },
];
// Old fabric slugs from the first demo still land on the right section.
export const FABRIC_ALIASES: Record<string, string> = { bamboo: "bamboo-cotton-french-terry", "recycled-mf-4-way": "recycled-microfiber-4-way", "vita-recycled-nylon": "vita-390" };

// Find your rhythm: activities from the live store. `pos` is the focal point of the 3:4 crop.
export const ACTIVITIES = [
  { name: "Run", line: "Clarity in motion", img: img.rhythmRun, pos: "50% 30%", alt: "Woman running past a glass door in black shorts and a white top" },
  { name: "Court Sports", line: "Focus, point by point", img: img.rhythmCourt, pos: "50% 45%", alt: "Woman seated on a court with a racket above the city" },
  { name: "Yoga", line: "Breath before movement", img: img.rhythmYoga, pos: "50% 40%", alt: "Woman seated cross-legged on a bench in grey leggings" },
  { name: "Lounge", line: "Rest as ritual", img: img.rhythmLounge, pos: "50% 30%", alt: "Woman in a brown zip hoodie and joggers seated on a stool" },
  { name: "Train", line: "Discipline, built daily", img: img.rhythmTrain, pos: "45% 40%", alt: "Woman lunging beside a pool in a blue long-sleeve top and shorts" },
];
export const fabricSlug = (name: string) => FABRICS.find((f) => f.name === name)?.slug ?? "";

const shared = [img.flatlaySet, img.cropMaterials, img.cropWall];
// `pairs` are DEMO sets (top + matching bottom). In Shopify these are the "complementary products" set per product.
export const products: Product[] = ([
  { id: "1", pairs: ["4", "3"], name: "Umey T-shirt", price: 25, category: "Tops", fabric: "Bamboo Cotton French Terry", colours: ["Deep Navy", "Warm Sand", "Feeling Still", "Grounded Brown", "Onyx Black"], sizes: SIZES, badge: "New", alt: "Model wearing the Umey T-shirt, front view", images: [img.teeFront, img.teeBack, ...shared] },
  { id: "2", pairs: ["6", "4"], name: "Product 02", price: 59, category: "Tops", fabric: "Bamboo Cotton French Terry", colours: ["Deep Navy", "Onyx Black", "Warm Sand"], sizes: SIZES, badge: "New", alt: "Back of the umey tee with the wave mark at the neckline", images: [img.teeBack, img.teeFront, ...shared] },
  { id: "3", pairs: ["5", "6"], name: "Product 03", price: 129, category: "Sets", fabric: "Recycled Microfiber 4-Way", colours: ["Deep Navy", "Warm Sand", "Grounded Brown"], sizes: SIZES, badge: "Set", alt: "Umey tote, tee and swing tags laid out on stone", images: [img.flatlaySet, img.cropMaterials, img.cropWall, img.heroFlatlay] },
  { id: "4", pairs: ["1", "2"], name: "Product 04", price: 79, category: "Bottoms", fabric: "VITA 390", colours: ["Deep Navy", "Warm Sand", "Grounded Brown", "Onyx Black"], sizes: SIZES, alt: "Folded navy, cream, green and brown leggings with the wave mark", images: [img.cropLeggings, img.flatlaySet, ...shared.slice(1)] },
  { id: "5", pairs: ["6", "7"], name: "Product 05", price: 65, category: "Tops", fabric: "Recycled Microfiber 4-Way", colours: ["Deep Navy", "Onyx Black"], sizes: SIZES, alt: "Folded navy umey tee with the wave label at the neck", images: [img.prodTeeNavy, img.flatlaySet, ...shared] },
  { id: "6", pairs: ["5", "2"], name: "Product 06", price: 85, category: "Bottoms", fabric: "Recycled Microfiber 4-Way", colours: ["Deep Navy", "Warm Sand"], sizes: SIZES, alt: "Folded navy umey leggings with the wave mark", images: [img.prodLeggingsNavy, img.cropLeggings, ...shared] },
  { id: "7", pairs: ["5", "1"], name: "Product 07", price: 85, category: "Bottoms", fabric: "VITA 390", colours: ["Grounded Brown", "Onyx Black"], sizes: SIZES, alt: "Folded deep green umey leggings", images: [img.prodLeggingsGreen, img.cropLeggings, ...shared] },
] as Omit<Product, "for" | "activities" | "tryOn">[]).map((p) => ({
  ...p,
  tryOn: TRY_ON_BY_CATEGORY[p.category],
  for: (p.category === "Tops" ? ["Women", "Men"] : ["Women"]) as Product["for"],
  activities: ACTIVITIES_BY_CATEGORY[p.category] ?? [],
}));


export const CATEGORIES = ["Tops", "Bottoms", "Sets"];
export const FABRIC_NAMES = FABRICS.map((f) => f.name);

export const SLOGANS = ["Designed for the body, aligned with the mind.", "Movement driven by mindset.", "Your mind — Your world."];


export const JOURNAL = [
  { img: img.waterfall, alt: "A waterfall in a green jungle" },
  { img: img.skylineYoga, alt: "Yoga mats on a rooftop with a city skyline" },
  { img: img.gymSunset, alt: "A private gym with floor-to-ceiling windows at sunset" },
  { img: img.spaPool, alt: "A quiet spa pool lit by a circular wall light" },
  { img: img.waveLounge, alt: "A sculpted wave-shaped lounger beside still water" },
  { img: img.heroFlatlay, alt: "Umey fabrics and folded leggings on a stone table in a palm-lined sanctuary" },
];

export const money = (n: number) => `€${n.toFixed(2)}`;

// "Pairs well with": the matching pieces for what is in the cart come first, then the rest of the collection.
// Each suggestion remembers which cart item it completes and in which colour, so the card can say so and open in that colour.
export type Suggestion = { product: Product; match?: { with: Product; colour?: string } };
export function pairsFor(lines: { pid: string; colour: string }[], limit = 4): Suggestion[] {
  const inCart = new Set(lines.map((l) => l.pid));
  const out: Suggestion[] = [];
  const add = (sug: Suggestion) => {
    if (out.length < limit && !inCart.has(sug.product.id) && !out.some((o) => o.product.id === sug.product.id)) out.push(sug);
  };
  // First choice for every cart item before anyone's second choice, so each item gets its match.
  const depth = Math.max(0, ...lines.map((l) => products.find((p) => p.id === l.pid)?.pairs.length ?? 0));
  for (let i = 0; i < depth; i++) {
    for (const l of lines) {
      const owner = products.find((p) => p.id === l.pid);
      const pair = products.find((p) => p.id === owner?.pairs[i]);
      if (owner && pair) add({ product: pair, match: { with: owner, colour: pair.colours.includes(l.colour) ? l.colour : undefined } });
    }
  }
  for (const p of products) add({ product: p });
  return out;
}
