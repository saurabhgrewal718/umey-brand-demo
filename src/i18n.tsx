import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "nl";

// Header, footer and primary buttons are translated in this demo. Everything else stays English.
const nl: Record<string, string> = {
  Shop: "Winkel",
  "Shop All": "Alles shoppen",
  "Shop by Intention": "Shop op intentie",
  "Our Philosophy": "Onze filosofie",
  "Our Story": "Ons verhaal",
  "Our Fabrics": "Onze stoffen",
  Journal: "Journal",
  Search: "Zoeken",
  Account: "Account",
  Bag: "Winkelmand",
  Help: "Hulp",
  Legal: "Juridisch",
  Privacy: "Privacy",
  Terms: "Voorwaarden",
  Contact: "Contact",
  "Shipping & Returns": "Verzending & retouren",
  "Shop the collection": "Bekijk de collectie",
  "View all": "Alles bekijken",
  "Add to cart": "In winkelmand",
  Checkout: "Afrekenen",
  "Your cart": "Je winkelmand",
  Remove: "Verwijderen",
  "Continue shopping": "Verder winkelen",
  "Size guide": "Maattabel",
  "Find your size": "Vind je maat",
  Subscribe: "Aanmelden",
  "Send message": "Verstuur bericht",
  "Join Umey": "Word lid van Umey",
  "Discover our philosophy": "Ontdek onze filosofie",
  Menu: "Menu",
  Women: "Dames",
  Men: "Heren",
  "Umey World": "Umey World",
  "The Practice": "De praktijk",
  "Umey Closet": "Umey Closet",
  "Subscribe and get 15% off your first purchase. Use code: UMEY15": "Meld je aan en krijg 15% korting op je eerste aankoop. Code: UMEY15",
  "15% off your first order: UMEY15": "15% korting op je eerste bestelling: UMEY15",
  "What are you looking for?": "Waar ben je naar op zoek?",
  "Close search": "Zoeken sluiten",
  "Close menu": "Menu sluiten",
  Suggestions: "Suggesties",
  Popular: "Populair",
  Products: "Producten",
  "Nothing matches that yet. Try a colour, a fabric or an intention.": "Nog niets gevonden. Probeer een kleur, een stof of een intentie.",
  "Explore the collection": "Ontdek de collectie",
  "Discover Umey World": "Ontdek Umey World",
  "Shop the T-shirt": "Shop het T-shirt",
  "About the fabric": "Over de stof",
  "All intentions": "Alle intenties",
  "Explore the philosophy": "Ontdek de filosofie",
  "Open your Umey Closet": "Open je Umey Closet",
  "Add to bag": "In winkelmand",
  "Your bag": "Je winkelmand",
  "Join Umey Circle.": "Word lid van Umey Circle.",
  "Become part of our world and enjoy 15% off your first order, early access to new collections and exclusive member benefits.":
    "Word deel van onze wereld en ontvang 15% korting op je eerste bestelling, vroege toegang tot nieuwe collecties en exclusieve voordelen voor leden.",
  "15% off": "15% korting",
  "your first order": "op je eerste bestelling",
  "Early access": "Vroege toegang",
  "to collections": "tot collecties",
  Exclusive: "Exclusieve",
  benefits: "voordelen",
  "Email address": "E-mailadres",
  "Enter your email": "Vul je e-mailadres in",
  "Become a member": "Word lid",
  "Complimentary membership. More than what you wear.": "Gratis lidmaatschap. Meer dan wat je draagt.",
  "Welcome to Umey Circle. Your welcome code is on its way to": "Welkom bij Umey Circle. Je welkomstcode is onderweg naar",
  Close: "Sluiten",
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };
const I18n = createContext<Ctx>(null!);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (k: string) => (lang === "nl" ? nl[k] ?? k : k);
  return <I18n.Provider value={{ lang, setLang, t }}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
