import type { CategorySlug, OccasionTag, Product, ProductReview, StyleTag } from "@/lib/types";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  faq?: { q: string; a: string }[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "necklaces",
    name: "Necklaces",
    tagline: "Chokers, rani haars & delicate everyday chains",
    image: "/images/necklace.jpg",
    faq: [
      {
        q: "Are Eena Meena necklaces skin-safe?",
        a: "Yes, every necklace is crafted with hypoallergenic brass or 92.5 sterling silver base and finished with nickel-free gold or rhodium plating.",
      },
      {
        q: "How should I store Kundan necklaces?",
        a: "Store each piece individually inside the velvet pouch provided, away from perfume, hairspray, and direct moisture.",
      },
    ],
  },
  {
    slug: "earrings",
    name: "Earrings",
    tagline: "Handcrafted jhumkas, chandbalis & dainty studs",
    image: "/images/earrings.jpg",
  },
  {
    slug: "bangles",
    name: "Bangles",
    tagline: "Emerald kadas, bridal stacks & antique choodis",
    image: "/images/bangles.jpg",
  },
  {
    slug: "rings",
    name: "Rings",
    tagline: "Adjustable cocktail rings & everyday solitaires",
    image: "/images/rings.jpg",
  },
  {
    slug: "jewellery-sets",
    name: "Jewellery Sets",
    tagline: "Curated bridal, mehendi & festive ensembles",
    image: "/images/hero-bridal.jpg",
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "Maang tikkas, payals, hair pins & brooches",
    image: "/images/hero-festive.jpg",
  },
  {
    slug: "bags",
    name: "Bags",
    tagline: "Embroidered zardozi potlis & pearl clutches",
    image: "/images/bags.jpg",
  },
  {
    slug: "perfumes",
    name: "Perfumes",
    tagline: "Signature jasmine, rose & sandalwood mists",
    image: "/images/hero-everyday.jpg",
  },
  {
    slug: "silver-925",
    name: "92.5 Silver",
    tagline: "Hallmarked everyday elegance in pure silver",
    image: "/images/hero-everyday.jpg",
  },
  {
    slug: "wedding",
    name: "Wedding Store",
    tagline: "Heirloom-inspired bridal & bridesmaid edits",
    image: "/images/hero-bridal.jpg",
  },
];

export const STYLES: { tag: StyleTag; slug: string; image: string; desc: string }[] = [
  { tag: "Kundan", slug: "kundan", image: "/images/necklace.jpg", desc: "Royal uncut-glass grandeur" },
  { tag: "Temple", slug: "temple", image: "/images/earrings.jpg", desc: "Heritage South Indian craft" },
  { tag: "American Diamond", slug: "american-diamond", image: "/images/hero-everyday.jpg", desc: "Effortless diamond sparkle" },
  { tag: "Oxidised", slug: "oxidised", image: "/images/bangles.jpg", desc: "Artisanal antique charm" },
  { tag: "92.5 Silver", slug: "92-5-silver", image: "/images/rings.jpg", desc: "Hallmarked minimalist poise" },
];

export const OCCASIONS: { tag: OccasionTag; slug: string; image: string; desc: string }[] = [
  { tag: "Wedding", slug: "wedding", image: "/images/hero-bridal.jpg", desc: "Bridal & sangeet icons" },
  { tag: "Party", slug: "party", image: "/images/rings.jpg", desc: "Cocktail-ready brilliance" },
  { tag: "Festive", slug: "festive", image: "/images/hero-festive.jpg", desc: "Diwali, Teej & puja edits" },
  { tag: "Casual", slug: "casual", image: "/images/hero-everyday.jpg", desc: "Daily work & brunch wear" },
];

export const PRODUCTS: Product[] = [
  {
    id: "em-01",
    slug: "noor-kundan-emerald-pearl-choker",
    sku: "EM-NCK-101",
    name: "Noor Kundan Emerald Pearl Choker",
    description:
      "Hand-set Kundan polki medallions nestled between three luminous rows of freshwater pearls and finished with emerald-green glass bead drops. Secured with an adjustable zari dori.",
    materialsAndCare:
      "Base metal: Lead-free brass with 22K matte gold micron plating. Stones: Hand-cut Kundan glass, faux freshwater pearls, emerald drops. Wipe gently with a soft dry cloth after wear.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: ["/images/necklace.jpg", "/images/hero-bridal.jpg"],
    price: 2499,
    mrp: 3999,
    costPrice: 1120,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 68,
    discountPercent: 38,
    rating: 4.9,
    reviewCount: 142,
    stock: 9,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    isBestSeller: true,
    isNew: true,
    variants: [
      { id: "v-1a", label: "Emerald Green", value: "Emerald", hex: "#0F4C3A", stock: 6 },
      { id: "v-1b", label: "Blush Pearl", value: "Blush", hex: "#E8B4B8", stock: 3 },
    ],
    status: "active",
  },
  {
    id: "em-02",
    slug: "gulbahar-blush-pearl-jhumkas",
    sku: "EM-EAR-102",
    name: "Gulbahar Blush Pearl Jhumkas",
    description:
      "Delicate floral-stud antique gold jhumkas crowned with pastel blush pink cabochons and fringed with tiny seed pearls that dance lightly as you move.",
    materialsAndCare:
      "Base metal: Hypoallergenic alloy with antique champagne gold finish. Push-back post closure. Keep away from water and perfumes.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: ["/images/earrings.jpg", "/images/hero-festive.jpg"],
    price: 799,
    mrp: 1299,
    costPrice: 310,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 26,
    discountPercent: 38,
    rating: 4.8,
    reviewCount: 218,
    stock: 18,
    styleTag: "Temple",
    occasionTag: "Festive",
    isBestSeller: true,
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-03",
    slug: "maharani-emerald-kundan-bangles-set-4",
    sku: "EM-BNG-103",
    name: "Maharani Emerald Kundan Bangles (Set of 4)",
    description:
      "Filigree-carved antique gold bangles studded with teardrop emerald stones encircled by delicate pearl halos. Ideal solo or stacked with glass choodis.",
    materialsAndCare:
      "Set of 4 openable/slip-on bangles in gold-toned brass. Clean with dry muslin cloth and store flat.",
    category: "bangles",
    categoryLabel: "Bangles",
    images: ["/images/bangles.jpg", "/images/hero-festive.jpg"],
    price: 1399,
    mrp: 2299,
    costPrice: 590,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 92,
    discountPercent: 39,
    rating: 4.7,
    reviewCount: 89,
    stock: 3,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    isBestSeller: true,
    variants: [
      { id: "v-3a", label: "Size 2.4", value: "2.4", stock: 1 },
      { id: "v-3b", label: "Size 2.6", value: "2.6", stock: 1 },
      { id: "v-3c", label: "Size 2.8", value: "2.8", stock: 1 },
    ],
    status: "active",
  },
  {
    id: "em-04",
    slug: "zoya-emerald-polki-cocktail-ring",
    sku: "EM-RNG-104",
    name: "Zoya Emerald Polki Cocktail Ring",
    description:
      "A faceted emerald-green centrepiece framed by shimmering uncut polki stones in an ornate champagne gold setting. Features a comfortable adjustable band.",
    materialsAndCare:
      "Adjustable shank fits Indian ring sizes 10–18. Nickel-free gold plating with anti-tarnish lacquer.",
    category: "rings",
    categoryLabel: "Rings",
    images: ["/images/rings.jpg", "/images/hero-bridal.jpg"],
    price: 499,
    mrp: 899,
    costPrice: 180,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 14,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 164,
    stock: 22,
    styleTag: "Kundan",
    occasionTag: "Party",
    isNew: true,
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-05",
    slug: "aanya-bridal-kundan-haram-set",
    sku: "EM-SET-105",
    name: "Aanya Bridal Kundan Necklace Set",
    description:
      "A complete heirloom-inspired bridal suite featuring a layered Kundan necklace, matching chandelier earrings, and a delicate maang tikka crafted for wedding portraits.",
    materialsAndCare:
      "Includes 1 necklace, 1 pair of earrings, 1 maang tikka in velvet keepsake box. Anti-tarnish sealed finish.",
    category: "jewellery-sets",
    categoryLabel: "Jewellery Sets",
    images: ["/images/hero-bridal.jpg", "/images/necklace.jpg"],
    price: 3299,
    mrp: 5499,
    costPrice: 1480,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 135,
    discountPercent: 40,
    rating: 4.9,
    reviewCount: 76,
    stock: 5,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    isBestSeller: true,
    status: "active",
  },
  {
    id: "em-06",
    slug: "chandni-zardozi-ivory-silk-potli",
    sku: "EM-BAG-106",
    name: "Chandni Zardozi Ivory Silk Potli",
    description:
      "Raw ivory silk potli bag intricately hand-embroidered with antique gold floral zardozi motifs, finished with dual pearl-beaded handles and silky tassels.",
    materialsAndCare:
      "Outer: Pure raw silk with metallic zari embroidery. Inner: Satin lining with inner slip pocket. Fits large smartphones easily.",
    category: "bags",
    categoryLabel: "Bags",
    images: ["/images/bags.jpg"],
    price: 1699,
    mrp: 2699,
    costPrice: 720,
    gstPercent: 12,
    hsnCode: "4202",
    weightG: 210,
    discountPercent: 37,
    rating: 4.8,
    reviewCount: 94,
    stock: 11,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    isNew: true,
    status: "active",
  },
  {
    id: "em-07",
    slug: "ira-925-silver-solitaire-pendant-set",
    sku: "EM-SLV-107",
    name: "Ira 92.5 Silver Solitaire Pendant & Studs",
    description:
      "Minimalist everyday luxury in hallmarked 92.5 sterling silver, set with AAA-grade cubic zirconia solitaires that shimmer effortlessly from office hours to dinner.",
    materialsAndCare:
      "Pure 92.5 sterling silver with rhodium anti-tarnish coat. Includes authenticity card. Chain length: 18 inches.",
    category: "silver-925",
    categoryLabel: "92.5 Silver",
    images: ["/images/hero-everyday.jpg"],
    price: 1499,
    mrp: 2499,
    costPrice: 680,
    gstPercent: 3,
    hsnCode: "7113",
    weightG: 12,
    discountPercent: 40,
    rating: 4.9,
    reviewCount: 188,
    stock: 14,
    styleTag: "92.5 Silver",
    occasionTag: "Casual",
    isBestSeller: true,
    status: "active",
  },
  {
    id: "em-08",
    slug: "meera-temple-jhumka-bangle-duo",
    sku: "EM-ACC-108",
    name: "Meera Festive Jhumka & Bangle Duo",
    description:
      "Our curated festive pairing bringing together bell-shaped antique gold jhumkas and enamel-inlaid emerald bangles for effortless Diwali and puja styling.",
    materialsAndCare:
      "Brass alloy with matte antique finish. Wipe gently with soft tissue before placing inside zip pouch.",
    category: "accessories",
    categoryLabel: "Accessories",
    images: ["/images/hero-festive.jpg", "/images/earrings.jpg"],
    price: 1299,
    mrp: 2199,
    costPrice: 540,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 74,
    discountPercent: 41,
    rating: 4.8,
    reviewCount: 63,
    stock: 8,
    styleTag: "Temple",
    occasionTag: "Festive",
    isNew: true,
    status: "active",
  },
  {
    id: "em-09",
    slug: "nizam-pearl-layered-collar-necklace",
    sku: "EM-NCK-109",
    name: "Nizam Pearl Layered Collar Necklace",
    description:
      "Graceful multi-strand Hyderabadi-inspired pearl necklace finished with delicate gold-plated spacers and a dainty emerald clasp.",
    materialsAndCare: "Shell pearls on knotted silk cord with brass clasp.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: ["/images/necklace.jpg"],
    price: 899,
    mrp: 1499,
    costPrice: 360,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 42,
    discountPercent: 40,
    rating: 4.6,
    reviewCount: 54,
    stock: 15,
    styleTag: "Kundan",
    occasionTag: "Festive",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-10",
    slug: "devika-dainty-ad-choker",
    sku: "EM-NCK-110",
    name: "Devika American Diamond Tennis Choker",
    description:
      "Sleek baguette-cut American diamond choker crafted for cocktail gowns, satin sarees, and effortless evening glamour.",
    materialsAndCare: "Rhodium-plated copper with AAA cubic zirconia stones.",
    category: "necklaces",
    categoryLabel: "Necklaces",
    images: ["/images/hero-everyday.jpg"],
    price: 1199,
    mrp: 1999,
    costPrice: 480,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 28,
    discountPercent: 40,
    rating: 4.7,
    reviewCount: 112,
    stock: 10,
    styleTag: "American Diamond",
    occasionTag: "Party",
    status: "active",
  },
  {
    id: "em-11",
    slug: "kaveri-temple-coin-drops",
    sku: "EM-EAR-111",
    name: "Kaveri Temple Coin Drop Earrings",
    description:
      "Compact matte-gold temple earrings accented with delicate pearl clusters—light enough for all-day festive celebrations.",
    materialsAndCare: "Gold-toned brass with protective lacquer.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: ["/images/earrings.jpg"],
    price: 399,
    mrp: 699,
    costPrice: 145,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 16,
    discountPercent: 43,
    rating: 4.7,
    reviewCount: 195,
    stock: 30,
    styleTag: "Temple",
    occasionTag: "Festive",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-12",
    slug: "TARA-oxidised-chandbali-studs",
    sku: "EM-EAR-112",
    name: "Tara Oxidised Silver Chandbalis",
    description:
      "Vintage crescent-moon oxidised chandbalis etched with fine jaali work and tiny ghungroo drops for kurtas and fusion denim.",
    materialsAndCare: "Antique oxidised German silver alloy.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: ["/images/hero-festive.jpg"],
    price: 349,
    mrp: 599,
    costPrice: 120,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 20,
    discountPercent: 42,
    rating: 4.8,
    reviewCount: 247,
    stock: 25,
    styleTag: "Oxidised",
    occasionTag: "Casual",
    isBestSeller: true,
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-13",
    slug: "saanjh-ad-drop-earrings",
    sku: "EM-EAR-113",
    name: "Saanjh American Diamond Tear Drops",
    description:
      "Featherlight solitaire drop earrings that catch candlelight beautifully at receptions and cocktail evenings.",
    materialsAndCare: "Rhodium finish with micro-pave AD stones.",
    category: "earrings",
    categoryLabel: "Earrings",
    images: ["/images/hero-everyday.jpg"],
    price: 449,
    mrp: 799,
    costPrice: 165,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 10,
    discountPercent: 44,
    rating: 4.8,
    reviewCount: 134,
    stock: 19,
    styleTag: "American Diamond",
    occasionTag: "Party",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-14",
    slug: "rhea-pearl-enamel-kada-pair",
    sku: "EM-BNG-114",
    name: "Rhea Emerald Enamel Kada (Pair)",
    description:
      "Deep forest-green meenakari kadas edged with beaded champagne gold borders—effortless sophistication in one slip-on pair.",
    materialsAndCare: "Hand-enamelled brass alloy. Avoid direct perfume contact.",
    category: "bangles",
    categoryLabel: "Bangles",
    images: ["/images/bangles.jpg"],
    price: 699,
    mrp: 1199,
    costPrice: 280,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 56,
    discountPercent: 42,
    rating: 4.7,
    reviewCount: 72,
    stock: 12,
    styleTag: "Kundan",
    occasionTag: "Festive",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-15",
    slug: "anika-silver-cuff-bangle",
    sku: "EM-BNG-115",
    name: "Anika 92.5 Silver Minimalist Cuff",
    description:
      "Sleek openable sterling silver cuff studded with tiny flush-set sparkle stones—built to stack next to your watch.",
    materialsAndCare: "92.5 hallmarked silver with rhodium shield.",
    category: "silver-925",
    categoryLabel: "92.5 Silver",
    images: ["/images/hero-everyday.jpg"],
    price: 1299,
    mrp: 2199,
    costPrice: 590,
    gstPercent: 3,
    hsnCode: "7113",
    weightG: 18,
    discountPercent: 41,
    rating: 4.8,
    reviewCount: 58,
    stock: 9,
    styleTag: "92.5 Silver",
    occasionTag: "Casual",
    isNew: true,
    status: "active",
  },
  {
    id: "em-16",
    slug: "roshni-solitaire-band-ring",
    sku: "EM-RNG-116",
    name: "Roshni American Diamond Halo Ring",
    description:
      "Delicate cushion-cut solitaire halo ring finished in soft champagne gold plating. Adjustable comfort band.",
    materialsAndCare: "Gold-plated brass with AAA zirconia.",
    category: "rings",
    categoryLabel: "Rings",
    images: ["/images/rings.jpg"],
    price: 299,
    mrp: 549,
    costPrice: 110,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 8,
    discountPercent: 46,
    rating: 4.6,
    reviewCount: 181,
    stock: 40,
    styleTag: "American Diamond",
    occasionTag: "Party",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-17",
    slug: "kavya-oxidised-mirror-ring",
    sku: "EM-RNG-117",
    name: "Kavya Oxidised Floral Mirror Ring",
    description:
      "Artisanal statement ring set with a tiny traditional mirror framed in antique oxidised petals.",
    materialsAndCare: "Hand-oxidised alloy with glass mirror.",
    category: "rings",
    categoryLabel: "Rings",
    images: ["/images/bangles.jpg"],
    price: 249,
    mrp: 449,
    costPrice: 85,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 12,
    discountPercent: 45,
    rating: 4.5,
    reviewCount: 93,
    stock: 28,
    styleTag: "Oxidised",
    occasionTag: "Casual",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-18",
    slug: "padmini-royal-bridal-choker-set",
    sku: "EM-SET-118",
    name: "Padmini Royal Bridal Choker Set",
    description:
      "Showstopping wedding choker paired with sculpted drop earrings in warm antique gold and deep emerald accents.",
    materialsAndCare: "Kundan-set alloy with braided zari dori.",
    category: "jewellery-sets",
    categoryLabel: "Jewellery Sets",
    images: ["/images/necklace.jpg"],
    price: 2799,
    mrp: 4699,
    costPrice: 1250,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 112,
    discountPercent: 40,
    rating: 4.9,
    reviewCount: 64,
    stock: 4,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    status: "active",
  },
  {
    id: "em-19",
    slug: "lakshmi-temple-festive-set",
    sku: "EM-SET-119",
    name: "Lakshmi Temple Motif Festive Set",
    description:
      "Traditional handcrafted temple necklace with matching jhumkis, rich with antique matte gold detailing.",
    materialsAndCare: "22K matte gold micron plating over brass.",
    category: "jewellery-sets",
    categoryLabel: "Jewellery Sets",
    images: ["/images/hero-festive.jpg"],
    price: 1899,
    mrp: 3199,
    costPrice: 810,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 86,
    discountPercent: 41,
    rating: 4.8,
    reviewCount: 109,
    stock: 7,
    styleTag: "Temple",
    occasionTag: "Festive",
    status: "active",
  },
  {
    id: "em-20",
    slug: "nisha-pearl-maang-tikka",
    sku: "EM-ACC-120",
    name: "Nisha Kundan & Pearl Maang Tikka",
    description:
      "Lightweight scalloped Kundan maang tikka finished with luminous pearl clusters and a discreet hair-pin hook.",
    materialsAndCare: "Kundan glass with faux pearl drops.",
    category: "accessories",
    categoryLabel: "Accessories",
    images: ["/images/hero-bridal.jpg"],
    price: 399,
    mrp: 699,
    costPrice: 145,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 15,
    discountPercent: 43,
    rating: 4.7,
    reviewCount: 121,
    stock: 20,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-21",
    slug: "sitara-bridal-pearl-clutch",
    sku: "EM-BAG-121",
    name: "Sitara Hand-Beaded Ivory Clutch",
    description:
      "Structured ivory evening potli clutch with shimmering antique gold threadwork and removable pearl sling chain.",
    materialsAndCare: "Silk base with hand-sewn glass beads and pearls.",
    category: "bags",
    categoryLabel: "Bags",
    images: ["/images/bags.jpg"],
    price: 1499,
    mrp: 2499,
    costPrice: 640,
    gstPercent: 12,
    hsnCode: "4202",
    weightG: 240,
    discountPercent: 40,
    rating: 4.8,
    reviewCount: 51,
    stock: 8,
    styleTag: "Kundan",
    occasionTag: "Party",
    status: "active",
  },
  {
    id: "em-22",
    slug: "raatrani-jasmine-oud-perfume",
    sku: "EM-PRF-122",
    name: "Raatrani Jasmine & Sandalwood EDP (50ml)",
    description:
      "An intimate floral-woody Eau de Parfum opening with night-blooming jasmine and blush rose over warm Mysore sandalwood.",
    materialsAndCare: "IFRA-compliant fragrance oils. Store in a cool, dry place away from sunlight.",
    category: "perfumes",
    categoryLabel: "Perfumes",
    images: ["/images/hero-everyday.jpg"],
    price: 899,
    mrp: 1399,
    costPrice: 310,
    gstPercent: 18,
    hsnCode: "3303",
    weightG: 180,
    discountPercent: 36,
    rating: 4.9,
    reviewCount: 168,
    stock: 24,
    styleTag: "92.5 Silver",
    occasionTag: "Casual",
    isNew: true,
    isBestSeller: true,
    status: "active",
  },
  {
    id: "em-23",
    slug: "kesar-rose-mist-perfume",
    sku: "EM-PRF-123",
    name: "Kesar Blush Rose Eau de Parfum (30ml)",
    description:
      "Handbag-friendly floral elixir marrying saffron warmth, dewy damask rose, and a whisper of white musk.",
    materialsAndCare: "Dermatologically tested fine fragrance mist. Vegan & cruelty-free.",
    category: "perfumes",
    categoryLabel: "Perfumes",
    images: ["/images/bags.jpg"],
    price: 479,
    mrp: 799,
    costPrice: 170,
    gstPercent: 18,
    hsnCode: "3303",
    weightG: 120,
    discountPercent: 40,
    rating: 4.7,
    reviewCount: 84,
    stock: 32,
    styleTag: "American Diamond",
    occasionTag: "Party",
    comboEligible: true,
    status: "active",
  },
  {
    id: "em-24",
    slug: "shagun-bridal-potli-necklace-combo",
    sku: "EM-WED-124",
    name: "Shagun Bridal Keepsake Hamper",
    description:
      "A thoughtfully gift-boxed trousseau pairing our embroidered ivory potli bag with a Kundan choker and blush jhumkas.",
    materialsAndCare: "Presented in our signature deep emerald & gold keepsake box.",
    category: "wedding",
    categoryLabel: "Wedding Store",
    images: ["/images/hero-bridal.jpg", "/images/bags.jpg"],
    price: 3999,
    mrp: 6499,
    costPrice: 1820,
    gstPercent: 3,
    hsnCode: "7117",
    weightG: 340,
    discountPercent: 38,
    rating: 5.0,
    reviewCount: 37,
    stock: 3,
    styleTag: "Kundan",
    occasionTag: "Wedding",
    isNew: true,
    status: "active",
  },
];

export const SAMPLE_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "Ananya Sharma",
    city: "Jaipur",
    rating: 5,
    title: "Looked straight out of a heritage boutique!",
    comment:
      "Wore it for my sister's sangeet and received non-stop compliments. The emerald drops and pearl finish look so rich in photos and it felt super comfortable all evening.",
    date: "14 Dec 2026",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Priya Nair",
    city: "Kochi",
    rating: 5,
    title: "Packaging & gift box were dreamy",
    comment:
      "Arrived in 3 days inside a lush emerald box with a handwritten gift note. Definitely ordering again for Diwali gifting.",
    date: "02 Dec 2026",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Meghna Kapoor",
    city: "New Delhi",
    rating: 4,
    title: "Gorgeous finish, lightweight feel",
    comment:
      "Delicate craftsmanship with zero rough edges. The gold tone is soft champagne rather than loud yellow, which matches pastel lehengas wonderfully.",
    date: "19 Nov 2026",
    verified: true,
  },
];

export interface ProductFilterOptions {
  category?: string;
  style?: string;
  occasion?: string;
  maxPrice?: number;
  minRating?: number;
  inStockOnly?: boolean;
  sort?: "popular" | "new" | "price-asc" | "price-desc" | "discount";
  q?: string;
}

export function getProducts(filters?: ProductFilterOptions): Product[] {
  let list = PRODUCTS.filter((p) => p.status === "active");

  if (filters?.category && filters.category !== "all") {
    list = list.filter((p) => {
      if (filters.category === "wedding") {
        return p.category === "wedding" || p.occasionTag === "Wedding";
      }
      if (filters.category === "silver-925") {
        return p.category === "silver-925" || p.styleTag === "92.5 Silver";
      }
      return p.category === filters.category;
    });
  }

  if (filters?.style) {
    const target = filters.style.toLowerCase();
    list = list.filter(
      (p) =>
        p.styleTag.toLowerCase() === target ||
        p.styleTag.toLowerCase().replace(/[^a-z0-9]+/g, "-") === target
    );
  }

  if (filters?.occasion) {
    const target = filters.occasion.toLowerCase();
    list = list.filter((p) => p.occasionTag.toLowerCase() === target);
  }

  if (filters?.maxPrice && filters.maxPrice > 0) {
    list = list.filter((p) => p.price <= filters.maxPrice!);
  }

  if (filters?.minRating && filters.minRating > 0) {
    list = list.filter((p) => p.rating >= filters.minRating!);
  }

  if (filters?.inStockOnly) {
    list = list.filter((p) => p.stock > 0);
  }

  if (filters?.q) {
    const q = filters.q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.styleTag.toLowerCase().includes(q) ||
        p.occasionTag.toLowerCase().includes(q)
    );
  }

  switch (filters?.sort) {
    case "new":
      return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    case "price-asc":
      return [...list].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...list].sort((a, b) => b.price - a.price);
    case "discount":
      return [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    case "popular":
    default:
      return [...list].sort((a, b) => b.reviewCount - a.reviewCount);
  }
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

export function getProductBySku(sku: string): Product | undefined {
  return PRODUCTS.find((p) => p.sku.toLowerCase() === sku.trim().toLowerCase());
}

export function searchProducts(query: string): Product[] {
  return getProducts({ q: query });
}

export function getCategories(): CategoryMeta[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAddonProducts(limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.price <= 499 && p.stock > 0).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.occasionTag === product.occasionTag)
  ).slice(0, limit);
}
