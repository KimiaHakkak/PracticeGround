// Storefront snapshot, 2026-12-30. Prices are in Canadian cents.
// Caffeine per can: https://en.manayerbamate.com/pages/faq
// Delivery discount: https://en.manayerbamate.com/pages/abonnement
function createProduct({ sourceSlug, nutrition, sliderAssets, ...product }) {
  const packageOptions = [
    {
      id: "12-pack",
      canCount: 12,
      canSizeMl: 355,
      priceCents: 3699,
      subscriptionPriceCents: null,
      inStock: true,
    },
    {
      id: "24-pack",
      canCount: 24,
      canSizeMl: 355,
      priceCents: 6999,
      subscriptionPriceCents: 6299,
      inStock: true,
    },
  ];

  return {
    ...product,
    sourceUrl: `https://en.manayerbamate.com/products/${sourceSlug}`,
    benefits: ["No crash", "Natural caffeine", "Antioxidants", "Vegan"],
    organic: true,
    price: { amountCents: packageOptions[0].priceCents, currency: "CAD" },
    packageOptions,
    availability: { inStock: packageOptions.some(pack => pack.inStock), quantity: null },
    subscriptionOptions: [
      { id: "biweekly", packageId: "24-pack", interval: "week", intervalCount: 2, discountPercent: 10 },
      { id: "monthly", packageId: "24-pack", interval: "month", intervalCount: 1, discountPercent: 10 },
    ],
    // Each nutrition panel describes one can. Null means the panel omits the value.
    nutrition: {
      servingSizeMl: 355,
      caffeineMg: 120,
      fatG: 0,
      cholesterolMg: 0,
      fibreG: null,
      ironMg: null,
      ...nutrition,
    },
    gallery: [product.image, product.hoverImage],
    sliderAssets: {
      canTexture: null,
      backgroundImage: null,
      illustrations: [],
      ...sliderAssets,
    },
  };
}

const mate = "Cold-brewed yerba mate (water and organic yerba mate)";
const hibiscus = "Organic dried hibiscus";
const sugar = "Organic cane sugar";
const lemon = "Organic lemon juice";
const certification = "ECOCERT Canada";

export const products = [
  createProduct({
    slug: "melon-and-mint",
    sourceSlug: "melon-et-menthe",
    id: 0,
    title: "Melon & Mint",
    description: "Sweet melon and cool mint pair with cold-brewed yerba mate in a lightly sparkling drink.",
    ingredients: [
      mate, "Sparkling water", sugar, lemon, "Natural flavours", "Citric acid",
      "Organic natural flavours",
    ],
    certification: null,
    nutrition: {
      calories: 60,
      carbohydratesG: 17,
      fibreG: 3,
      sugarsG: 14,
      proteinG: 0.3,
      sodiumMg: 5,
      potassiumMg: 125,
      calciumMg: 20,
      ironMg: 0,
      dailyValuePercent: { fat: 0, fibre: 11, sugars: 14, sodium: 0, potassium: 4, calcium: 2, iron: 0 },
    },
    image: "/melon.png",
    hoverImage: "/melon_hover.png",
    color: "rgb(172, 208, 132)",
    buttonColor: "rgb(25, 94, 28)",
    sliderAssets: {
      canTexture: "/MANA_canette_melon_mint_mat.png",
      backgroundImage: "/fond4.png",
      illustrations: ["/home_fleur.svg"],
    },
  }),
  createProduct({
    slug: "grapefruit",
    sourceSlug: "pamplemousse",
    id: 1,
    title: "Grapefruit",
    description: "Tasty combination of bitter grapefruit and Yerba Mate. A light residual sweetness brings a pleasant acidity.",
    ingredients: [mate, sugar, lemon, "Citric acid", "Natural grapefruit flavour"],
    certification,
    nutrition: {
      calories: 60,
      carbohydratesG: 14,
      sugarsG: 13,
      proteinG: 0,
      sodiumMg: 0,
      potassiumMg: 10,
      calciumMg: 10,
      dailyValuePercent: { fat: 0, sugars: 13, sodium: 0, potassium: 1, calcium: 1 },
    },
    image: "/grapefruit.png",
    hoverImage: "/grapefruit_hover.png",
    color: "rgb(255, 211, 114)",
    buttonColor: "rgb(241, 91, 64)",
    sliderAssets: {
      backgroundImage: "/fond1.png",
      illustrations: ["/woman.svg"],
    },
  }),
  createProduct({
    slug: "blackberry-and-hibiscus",
    sourceSlug: "mure-et-hibiscus",
    id: 2,
    title: "Blackberry & Hibiscus",
    description: "Blackberry adds a fruity note to sparkling cold-brewed mate, with a floral finish from dried hibiscus.",
    ingredients: [mate, hibiscus, sugar, lemon, "Citric acid", "Natural flavours"],
    certification,
    nutrition: {
      calories: 50,
      carbohydratesG: 13,
      sugarsG: 13,
      proteinG: 0,
      sodiumMg: 0,
      potassiumMg: 10,
      calciumMg: 10,
      dailyValuePercent: { fat: 0, sugars: 13, sodium: 0, potassium: 1, calcium: 1 },
    },
    image: "/blackberry.png",
    hoverImage: "/blackberry_hover.png",
    color: "rgb(136, 193, 248)",
    buttonColor: "rgb(43, 61, 115)",
    sliderAssets: {
      canTexture: "/MANA_canette_hibiscus_color_for_mat.png",
      backgroundImage: "/fond2.png",
      illustrations: ["/fleur.png", "/home_planet.svg"],
    },
  }),
  createProduct({
    slug: "tropical",
    sourceSlug: "punch-tropical",
    id: 3,
    title: "Tropical",
    description: "Mango and papaya give this cold-brewed yerba mate a tropical flavour with a hint of spice.",
    ingredients: [mate, sugar, lemon, "Citric acid", "Organic natural flavour", "Natural flavour"],
    certification,
    nutrition: {
      calories: 60,
      carbohydratesG: 15,
      sugarsG: 14,
      proteinG: 0,
      sodiumMg: 15,
      potassiumMg: 10,
      calciumMg: 10,
      dailyValuePercent: { fat: 0, sugars: 14, sodium: 1, potassium: 1, calcium: 1 },
    },
    image: "/tropical.png",
    hoverImage: "/tropical_hover.png",
    color: "rgb(246, 177, 207)",
    buttonColor: "rgb(231, 47, 99)",
    sliderAssets: {
      canTexture: "/MANA_canette_tropical_color_for_mat.png",
      backgroundImage: "/fond3.png",
      illustrations: ["/mangue.svg"],
    },
  }),
  createProduct({
    slug: "discovery-box",
    sourceSlug: "boite-decouverte",
    id: 4,
    title: "Discovery Box",
    description: "Try all four flavours in one mixed case, from tart grapefruit and floral blackberry to tropical fruit and melon with mint.",
    includedSlugs: ["grapefruit", "blackberry-and-hibiscus", "tropical", "melon-and-mint"],
    // The box page lists a summary. Use the individual flavour for a specific can.
    ingredients: [mate, hibiscus, sugar, lemon, "Citric acid", "Natural flavour", "Organic natural flavour"],
    certification,
    nutrition: {
      calories: null,
      carbohydratesG: null,
      sugarsG: null,
      sodiumMg: null,
      ranges: {
        calories: { min: 50, max: 60 },
        carbohydratesG: { min: 13, max: 15 },
        sugarsG: { min: 13, max: 14 },
        sodiumMg: { min: 0, max: 15 },
      },
      proteinG: 0,
      potassiumMg: 10,
      calciumMg: 10,
      dailyValuePercent: { fat: 0, potassium: 1, calcium: 1 },
      dailyValuePercentRanges: { sugars: { min: 13, max: 14 }, sodium: { min: 0, max: 1 } },
    },
    image: "/discovery.png",
    hoverImage: "/discovery_hover.png",
  }),
];
