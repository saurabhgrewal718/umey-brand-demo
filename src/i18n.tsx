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
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string };
const I18n = createContext<Ctx>(null!);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (k: string) => (lang === "nl" ? nl[k] ?? k : k);
  return <I18n.Provider value={{ lang, setLang, t }}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
