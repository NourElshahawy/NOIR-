export const BRAND = {
  name: "NOIR",
  tagline: ["Coffee is not a drink.", "It's a journey."],
};

export const HERO = {
  lines: ["COFFEE", "IS NOT", "A DRINK.", "IT'S A JOURNEY."],
  scrollCue: "Scroll to discover",
};

export const JOURNEY = [
  {
    id: "beans",
    index: "01",
    title: "BEANS",
    line: "It starts with a single bean.",
  },
  {
    id: "roast",
    index: "02",
    title: "ROAST",
    line: "Heat changes everything.",
    temps: ["180°C", "200°C", "220°C"],
  },
  {
    id: "grind",
    index: "03",
    title: "GRIND",
    line: "Break it down.",
  },
  {
    id: "brew",
    index: "04",
    title: "BREW",
    lines: ["Pressure.", "Water.", "Time."],
  },
  {
    id: "taste",
    index: "05",
    title: "TASTE",
    line: "The final step.",
    words: [
      { label: "AROMA", from: "left", pos: "top-left" },
      { label: "BODY", from: "right", pos: "top-right" },
      { label: "ACIDITY", from: "bottom", pos: "bottom-center" },
      { label: "SWEETNESS", from: "scale", pos: "mid-left" },
      { label: "FINISH", from: "fade", pos: "mid-right" },
    ],
  },
];

export const FINAL_CTA = {
  heading: ["FIND YOUR", "PERFECT BREW"],
  subline: "EXPLORE THE MENU",
  button: "VIEW MENU",
};

export const MENU = [
  {
    id: "espresso",
    name: "ESPRESSO",
    price: "45",
    description: "Dense, dark, uncompromising.",
  },
  {
    id: "latte",
    name: "LATTE",
    price: "55",
    description: "Espresso softened by silk.",
  },
  {
    id: "v60",
    name: "V60",
    price: "60",
    description: "Clarity, poured by hand.",
  },
  {
    id: "cold-brew",
    name: "COLD BREW",
    price: "50",
    description: "Slow time, steeped cold.",
  },
];

export const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#beans" },
  { label: "Contact", href: "#footer" },
];
