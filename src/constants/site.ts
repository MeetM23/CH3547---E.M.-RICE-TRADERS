export const site = {
  name: "EM Rice Traders",
  legalName: "EM RICE TRADERS",
  tagline: "Rice trading & supply",
  description:
    "EM Rice Traders supplies quality rice to households, retailers and businesses: sourced from trusted mills, checked lot by lot and delivered on time.",
  url: "https://emricetraders.com",
  email: "emricetraders2025@gmail.com",
  phoneDisplay: "+91 99529 30376",
  phoneHref: "tel:+919952930376",
  whatsappNumber: "919952930376",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Our Rice" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
] as const;

export type RiceCategory = "Raw" | "Boiled" | "Aromatic";

export type Rice = {
  slug: string;
  name: string;
  local?: string;
  category: RiceCategory;
  grain: string;
  bestFor: string;
  note: string;
  /** Relative grain length & plumpness used to draw the grain on each tag */
  shape: { length: number; width: number };
};

/*
 * Typical range for a South Indian rice trader.
 * Confirm the exact varieties, grades and pack sizes with the client before launch.
 */
export const rice: Rice[] = [
  {
    slug: "ponni-raw",
    name: "Ponni Raw Rice",
    local: "Ponni Pacharisi",
    category: "Raw",
    grain: "Medium, slender",
    bestFor: "Everyday meals, variety rice, pongal",
    note: "Soft and light, cooks evenly and stays separate. The everyday rice of most South Indian kitchens.",
    shape: { length: 26, width: 7.5 },
  },
  {
    slug: "ponni-boiled",
    name: "Ponni Boiled Rice",
    local: "Ponni Puzhungal Arisi",
    category: "Boiled",
    grain: "Medium, firm",
    bestFor: "Daily meals, hotels and mess kitchens",
    note: "Parboiled for a firmer grain that holds through reheating. A steady choice for daily and bulk cooking.",
    shape: { length: 25, width: 8 },
  },
  {
    slug: "sona-masoori",
    name: "Sona Masoori",
    category: "Raw",
    grain: "Medium, lightweight",
    bestFor: "Plain rice, curd rice, lemon rice",
    note: "Light and gently aromatic, with low starch. A favourite for families and retail shelves.",
    shape: { length: 24, width: 7 },
  },
  {
    slug: "idli-rice",
    name: "Idli Rice",
    local: "Idli Arisi",
    category: "Boiled",
    grain: "Short, bold",
    bestFor: "Idli and dosa batter",
    note: "A bold parboiled grain chosen for batter. It grinds smooth and gives soft, fluffy idlis.",
    shape: { length: 20, width: 9.5 },
  },
  {
    slug: "seeraga-samba",
    name: "Seeraga Samba",
    category: "Aromatic",
    grain: "Small, cumin-like",
    bestFor: "Biryani, ghee rice, festive cooking",
    note: "Tamil Nadu's own fragrant biryani rice. Tiny grains that soak up spice and stay distinct.",
    shape: { length: 15, width: 6.5 },
  },
  {
    slug: "basmati",
    name: "Basmati Rice",
    category: "Aromatic",
    grain: "Extra long, slender",
    bestFor: "Pulao, biryani, special occasions",
    note: "Long grains that lengthen as they cook, with a natural fragrance. For hotels, caterers and the festive table.",
    shape: { length: 32, width: 6 },
  },
];

export const audiences = [
  {
    title: "Households",
    body: "Consistent quality, bag after bag, for the rice your family eats every day.",
  },
  {
    title: "Retailers & shops",
    body: "Reliable stock of popular varieties, priced so your shelf can compete.",
  },
  {
    title: "Hotels & caterers",
    body: "Bulk supply of daily and biryani rice, with dependable timing.",
  },
  {
    title: "Wholesale buyers",
    body: "Volume orders by the lot, with honest weights and clear pricing.",
  },
];

export const workSteps = [
  {
    step: "01",
    title: "Sourced",
    body: "We buy from mills and suppliers we know, and choose lots by season and variety.",
  },
  {
    step: "02",
    title: "Checked",
    body: "We look at every lot for grain size, colour, moisture and broken grains before it is ours.",
  },
  {
    step: "03",
    title: "Packed",
    body: "Clean, sealed bags in the sizes you need, every one weighed to the right amount.",
  },
  {
    step: "04",
    title: "Delivered",
    body: "Dispatched on schedule to your home, shop or kitchen.",
  },
];
