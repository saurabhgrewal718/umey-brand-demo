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

export const SIZES = ["XS", "S", "M", "L", "XL"];
export const FREE_SHIPPING_THRESHOLD = 150; // placeholder, confirm with client

// Shop by Intention: each colour carries an intention (`word`). The pairs below are placeholders until the client confirms them.
export const COLOURS = [
  { name: "Deep navy", word: "Calm", bg: "#0A1A2A", fg: "#F4F2EE", img: img.colourNavy, alt: "Deep navy water texture" },
  { name: "Off-white", word: "Clarity", bg: "#F4F2EE", fg: "#2A2420", img: img.colourOffwhite, alt: "Off-white sand texture" },
  { name: "Light blue", word: "Focused", bg: "#C7D4E1", fg: "#0A1A2A", img: img.colourLightblue, alt: "Light blue marble texture" },
  { name: "Deep green", word: "Growth", bg: "#1E3A32", fg: "#F4F2EE", img: img.colourGreen, alt: "Deep green bamboo texture" },
  { name: "Charcoal", word: "Strength", bg: "#2A2420", fg: "#F4F2EE", img: img.colourCharcoal, alt: "Charcoal stone texture" },
];
export const COLOUR_HEX: Record<string, string> = Object.fromEntries(COLOURS.map((c) => [c.name, c.bg]));
export const COLOUR_WORD: Record<string, string> = Object.fromEntries(COLOURS.map((c) => [c.name, c.word]));
export const intentionByWord = (word: string) => COLOURS.find((c) => c.word.toLowerCase() === word.toLowerCase());

// Specifications and sustainability claims come from the brand deck and are NOT verified yet. Confirm them before launch.
export const FABRICS = [
  {
    slug: "bamboo",
    name: "Bamboo",
    text: "Grows without pesticides and uses 30% less water than cotton. Naturally thermoregulating and breathable.",
    composition: "[Composition to be confirmed]",
    properties: ["Naturally thermoregulating", "Breathable", "Grown without pesticides", "30% less water than cotton"],
    why: "Bamboo is the most intentional natural fibre we know, and the foundation of the collection.",
    img: img.fabricBamboo,
    alt: "Soft white bamboo fabric twisted in a spiral",
  },
  {
    slug: "recycled-mf-4-way",
    name: "Recycled MF 4-Way",
    text: "86% recycled polyester, 14% elastane. Fully recycled, with four-way stretch built for movement.",
    composition: "86% recycled polyester, 14% elastane",
    properties: ["Four-way stretch, built for movement", "Recycled polyester"],
    why: "Sourced with responsibility. It reduces CO2 compared with virgin polyester.",
    // Animated loop from a Pinterest pin (placeholder, rights not cleared). `still` is shown to visitors who ask for reduced motion.
    img: img.fabricWave,
    still: img.fabricWaveStill,
    alt: "A band of beige fabric flowing in a wave against a dark background",
  },
  {
    slug: "vita-recycled-nylon",
    name: "VITA Recycled Nylon",
    text: "78% recycled polyamide, 22% Lycra Xtra Life. Made from post-consumer waste, fishing nets and industrial scraps.",
    composition: "78% recycled polyamide, 22% Lycra Xtra Life",
    properties: ["Recycled from post-consumer waste, fishing nets and industrial scraps", "Lycra Xtra Life: the elasticity holds 10x longer"],
    why: "A fabric that keeps its stretch is a fabric you replace less often. Less waste, more performance.",
    img: img.fabricVita,
    alt: "White recycled nylon fabric twisted in a spiral",
  },
];
export const fabricSlug = (name: string) => FABRICS.find((f) => f.name === name)?.slug ?? "";

const shared = [img.flatlaySet, img.cropMaterials, img.cropWall];
// `pairs` are DEMO sets (top + matching bottom). In Shopify these are the "complementary products" set per product.
export const products: Product[] = [
  { id: "1", pairs: ["4", "3"], name: "Product 01", price: 59, category: "Tops", fabric: "Bamboo", colours: ["Deep navy", "Off-white", "Light blue", "Deep green", "Charcoal"], sizes: SIZES, badge: "New", alt: "Model wearing the umey tee in dusty mauve, front view", images: [img.teeFront, img.teeBack, ...shared] },
  { id: "2", pairs: ["6", "4"], name: "Product 02", price: 59, category: "Tops", fabric: "Bamboo", colours: ["Deep navy", "Charcoal", "Off-white"], sizes: SIZES, badge: "New", alt: "Back of the umey tee with the wave mark at the neckline", images: [img.teeBack, img.teeFront, ...shared] },
  { id: "3", pairs: ["5", "6"], name: "Product 03", price: 129, category: "Sets", fabric: "Recycled MF 4-Way", colours: ["Deep navy", "Off-white", "Deep green"], sizes: SIZES, badge: "Set", alt: "Umey tote, tee and swing tags laid out on stone", images: [img.flatlaySet, img.cropMaterials, img.cropWall, img.heroFlatlay] },
  { id: "4", pairs: ["1", "2"], name: "Product 04", price: 79, category: "Bottoms", fabric: "VITA Recycled Nylon", colours: ["Deep navy", "Off-white", "Deep green", "Charcoal"], sizes: SIZES, alt: "Folded navy, cream, green and brown leggings with the wave mark", images: [img.cropLeggings, img.flatlaySet, ...shared.slice(1)] },
  { id: "5", pairs: ["6", "7"], name: "Product 05", price: 65, category: "Tops", fabric: "Recycled MF 4-Way", colours: ["Deep navy", "Charcoal"], sizes: SIZES, alt: "Folded navy umey tee with the wave label at the neck", images: [img.prodTeeNavy, img.flatlaySet, ...shared] },
  { id: "6", pairs: ["5", "2"], name: "Product 06", price: 85, category: "Bottoms", fabric: "Recycled MF 4-Way", colours: ["Deep navy", "Off-white"], sizes: SIZES, alt: "Folded navy umey leggings with the wave mark", images: [img.prodLeggingsNavy, img.cropLeggings, ...shared] },
  { id: "7", pairs: ["5", "1"], name: "Product 07", price: 85, category: "Bottoms", fabric: "VITA Recycled Nylon", colours: ["Deep green", "Charcoal"], sizes: SIZES, alt: "Folded deep green umey leggings", images: [img.prodLeggingsGreen, img.cropLeggings, ...shared] },
].map((p) => ({ ...p, tryOn: TRY_ON_BY_CATEGORY[p.category] }));

export const CATEGORIES = ["Tops", "Bottoms", "Sets"];
export const FABRIC_NAMES = FABRICS.map((f) => f.name);

export const SLOGANS = ["Designed for the body, aligned with the mind.", "Movement driven by mindset.", "Your mind — Your world."];

export const POSTS = [
  { img: img.teeFront, alt: "Model wearing the umey tee in dusty mauve", spots: [{ x: 50, y: 46, pid: "1" }] },
  { img: img.meditatePool, alt: "Person meditating at an infinity pool at sunset", spots: [] as { x: number; y: number; pid: string }[] },
  { img: img.skylineYoga, alt: "Yoga mats on a rooftop with a city skyline", spots: [] as { x: number; y: number; pid: string }[] },
  { img: img.teeBack, alt: "Back of the umey tee with the wave mark at the neckline", spots: [{ x: 52, y: 52, pid: "2" }] },
  { img: img.gymSunset, alt: "A private gym with floor-to-ceiling windows at sunset", spots: [] as { x: number; y: number; pid: string }[] },
];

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
