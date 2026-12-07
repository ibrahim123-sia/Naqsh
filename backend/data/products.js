// data/products.js
// Placeholder catalog for local seeding. Swap these entries out for real
// products (with real Cloudinary-hosted photography) via the admin panel.

const products = [
  // ---------- Necklaces & Sets ----------
  {
    name: "Zoya Kundan Bridal Set",
    description:
      "A statement Kundan necklace and earring set with hand-set stones and a cascading pearl fringe. Built for baraat and walima looks that need to hold their own on camera.",
    price: 4500,
    discountPrice: 3800,
    countInStock: 18,
    sku: "NQS-NECK-001",
    category: "Necklaces & Sets",
    brand: "Naqsh",
    material: ["Kundan", "Pearl", "Gold Plated"],
    occasion: ["Bridal", "Festive/Eid"],
    color: ["Gold"],
    collections: "Bridal Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/19646999/pexels-photo-19646999.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Zoya Kundan bridal necklace set close-up",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["kundan", "bridal", "necklace-set"],
  },
  {
    name: "Meenakari Choker Set",
    description:
      "Hand-painted Meenakari enamel work in jewel tones, finished with a matching choker and jhumki earrings. A festive favourite for Eid and mehndi functions.",
    price: 3200,
    countInStock: 26,
    sku: "NQS-NECK-002",
    category: "Necklaces & Sets",
    brand: "Naqsh",
    material: ["Meenakari", "Gold Plated"],
    occasion: ["Festive/Eid", "Party Wear"],
    color: ["Multicolor", "Gold"],
    collections: "Festive Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/35528689/pexels-photo-35528689.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Meenakari enamel choker set on display",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["meenakari", "choker", "eid"],
  },
  {
    name: "Pearl Drop Layered Necklace",
    description:
      "A soft, layered necklace of freshwater-style pearls on a delicate gold-plated chain — dresses up a plain kurta or a little black dress with equal ease.",
    price: 2600,
    countInStock: 30,
    sku: "NQS-NECK-003",
    category: "Necklaces & Sets",
    brand: "Naqsh",
    material: ["Pearl", "Gold Plated"],
    occasion: ["Party Wear", "Casual"],
    color: ["Ivory", "Gold"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/17555295/pexels-photo-17555295.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Layered pearl necklace close-up",
      },
    ],
    isPublished: true,
    tags: ["pearl", "layered", "everyday"],
  },

  // ---------- Earrings ----------
  {
    name: "Chandbali Jhumka Earrings",
    description:
      "Classic gold-plated Chandbali silhouette with a Kundan-studded crescent and dangling jhumki bells — the earring every desi wardrobe needs on standby.",
    price: 1800,
    discountPrice: 1500,
    countInStock: 40,
    sku: "NQS-EARR-001",
    category: "Earrings",
    brand: "Naqsh",
    material: ["Gold Plated", "Kundan"],
    occasion: ["Festive/Eid", "Formal"],
    color: ["Gold"],
    collections: "Festive Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Gold Chandbali jhumka earrings held in hand",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["jhumka", "chandbali", "gold"],
  },
  {
    name: "Polki Stud Earrings",
    description:
      "Uncut-look Polki stones set in a rhodium finish for a cool-toned sparkle that photographs beautifully next to pastel and white outfits.",
    price: 1500,
    countInStock: 35,
    sku: "NQS-EARR-002",
    category: "Earrings",
    brand: "Naqsh",
    material: ["Stone Studded", "Rhodium"],
    occasion: ["Party Wear", "Formal"],
    color: ["Silver", "White"],
    collections: "Party Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/16242338/pexels-photo-16242338.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Silver Polki stud earrings in a jewelry box",
      },
    ],
    isPublished: true,
    tags: ["polki", "studs", "silver"],
  },
  {
    name: "Meenakari Peacock Jhumkis",
    description:
      "Peacock-motif jhumkis in layered Meenakari enamel with a fine pearl edge — a bridal-week staple for dholki and mehndi.",
    price: 2200,
    countInStock: 20,
    sku: "NQS-EARR-003",
    category: "Earrings",
    brand: "Naqsh",
    material: ["Meenakari", "Pearl"],
    occasion: ["Bridal", "Festive/Eid"],
    color: ["Green", "Gold"],
    collections: "Bridal Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/18597841/pexels-photo-18597841.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Meenakari peacock jhumki earrings on model",
      },
    ],
    isPublished: true,
    tags: ["meenakari", "peacock", "jhumki"],
  },

  // ---------- Rings ----------
  {
    name: "Kundan Adjustable Ring",
    description:
      "An open-back adjustable band holding a hand-set Kundan centrepiece — one size, zero fuss, endless festive mileage.",
    price: 1200,
    countInStock: 45,
    sku: "NQS-RING-001",
    category: "Rings",
    brand: "Naqsh",
    material: ["Kundan", "Gold Plated"],
    occasion: ["Party Wear", "Festive/Eid"],
    color: ["Gold"],
    size: ["Adjustable"],
    collections: "Festive Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/12896285/pexels-photo-12896285.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Gold Kundan adjustable ring on a tray",
      },
    ],
    isPublished: true,
    tags: ["kundan", "adjustable", "ring"],
  },
  {
    name: "Antique Finish Cocktail Ring",
    description:
      "An oxidised, antique-finish cocktail ring with a bold floral face — inspired by Bikaneri silver work, sized for daily statement wear.",
    price: 1400,
    countInStock: 28,
    sku: "NQS-RING-002",
    category: "Rings",
    brand: "Naqsh",
    material: ["Antique Finish", "Silver Plated"],
    occasion: ["Formal", "Casual"],
    color: ["Silver"],
    size: ["Adjustable"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/6262842/pexels-photo-6262842.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Antique finish cocktail ring close-up",
      },
    ],
    isPublished: true,
    tags: ["antique", "oxidised", "cocktail-ring"],
  },
  {
    name: "Stone Studded Statement Ring",
    description:
      "A cluster of multicolour stones set in a wide gold-plated band — the ring that does the talking so your outfit doesn't have to.",
    price: 1600,
    countInStock: 22,
    sku: "NQS-RING-003",
    category: "Rings",
    brand: "Naqsh",
    material: ["Stone Studded", "Gold Plated"],
    occasion: ["Bridal", "Party Wear"],
    color: ["Multicolor", "Gold"],
    size: ["Adjustable"],
    collections: "Bridal Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/32382386/pexels-photo-32382386.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Stone studded statement ring on hand with bracelet",
      },
    ],
    isPublished: true,
    tags: ["statement", "stone-studded", "ring"],
  },

  // ---------- Bangles & Bracelets ----------
  {
    name: "Kaleeray Bridal Bangle Set",
    description:
      "A set of gold-plated bridal bangles with hanging kaleeray charms — traditionally worn by the bride at her mehndi and walima for good luck.",
    price: 3500,
    discountPrice: 2999,
    countInStock: 15,
    sku: "NQS-BANG-001",
    category: "Bangles & Bracelets",
    brand: "Naqsh",
    material: ["Gold Plated"],
    occasion: ["Bridal"],
    color: ["Gold"],
    size: ["2.4\"", "2.6\"", "2.8\""],
    collections: "Bridal Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/34260692/pexels-photo-34260692.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Gold bridal bangles with kaleeray on hands",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["kaleeray", "bridal", "bangles"],
  },
  {
    name: "Meenakari Bangle Set (Set of 6)",
    description:
      "Six stacking bangles finished in layered Meenakari enamel — mix, match, and stack for a full-arm festive look.",
    price: 2100,
    countInStock: 32,
    sku: "NQS-BANG-002",
    category: "Bangles & Bracelets",
    brand: "Naqsh",
    material: ["Meenakari"],
    occasion: ["Festive/Eid", "Party Wear"],
    color: ["Multicolor"],
    size: ["2.4\"", "2.6\"", "2.8\""],
    collections: "Festive Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/12495610/pexels-photo-12495610.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Set of six Meenakari bangles stacked",
      },
    ],
    isPublished: true,
    tags: ["meenakari", "bangles", "stacking"],
  },
  {
    name: "Rhodium Cuff Bracelet",
    description:
      "A sleek, open-cuff bracelet in a bright rhodium finish — minimal enough for the office, sturdy enough for daily wear.",
    price: 1300,
    countInStock: 38,
    sku: "NQS-BANG-003",
    category: "Bangles & Bracelets",
    brand: "Naqsh",
    material: ["Rhodium"],
    occasion: ["Casual", "Formal"],
    color: ["Silver"],
    size: ["Adjustable"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/32382386/pexels-photo-32382386.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Rhodium cuff bracelet on wrist",
      },
    ],
    isPublished: true,
    tags: ["rhodium", "cuff", "minimal"],
  },

  // ---------- Pendants & Chains ----------
  {
    name: "Layered Gold Chain Pendant",
    description:
      "Two fine gold-plated chains layered with a single geometric pendant — an easy everyday piece that never comes off.",
    price: 1700,
    countInStock: 33,
    sku: "NQS-PEND-001",
    category: "Pendants & Chains",
    brand: "Naqsh",
    material: ["Gold Plated"],
    occasion: ["Casual", "Formal"],
    color: ["Gold"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/8105125/pexels-photo-8105125.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Layered gold chain with pendant",
      },
    ],
    isPublished: true,
    tags: ["layered", "chain", "pendant"],
  },
  {
    name: "Minimalist Coin Pendant",
    description:
      "An antique-finish coin pendant on a slim chain — inspired by heirloom coin jewellery, sized down for everyday layering.",
    price: 1100,
    countInStock: 42,
    sku: "NQS-PEND-002",
    category: "Pendants & Chains",
    brand: "Naqsh",
    material: ["Antique Finish"],
    occasion: ["Casual"],
    color: ["Gold"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/10804840/pexels-photo-10804840.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Minimalist coin pendant hanging",
      },
    ],
    isPublished: true,
    tags: ["coin", "minimal", "pendant"],
  },
  {
    name: "Emerald Drop Pendant Set",
    description:
      "A deep-emerald stone drop pendant with matching earrings, set in antique gold — built for the one formal dinner that matters.",
    price: 2400,
    countInStock: 19,
    sku: "NQS-PEND-003",
    category: "Pendants & Chains",
    brand: "Naqsh",
    material: ["Stone Studded", "Gold Plated"],
    occasion: ["Formal", "Party Wear"],
    color: ["Green", "Gold"],
    collections: "Party Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/35528689/pexels-photo-35528689.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Emerald drop pendant and earring set",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["emerald", "pendant-set", "formal"],
  },

  // ---------- Anklets ----------
  {
    name: "Silver Ghungroo Payal",
    description:
      "Traditional silver-plated payal with tiny ghungroo bells that chime softly with every step — a mehndi-night favourite.",
    price: 1600,
    countInStock: 27,
    sku: "NQS-ANKL-001",
    category: "Anklets",
    brand: "Naqsh",
    material: ["Silver Plated"],
    occasion: ["Festive/Eid", "Bridal"],
    color: ["Silver"],
    size: ["Adjustable"],
    collections: "Festive Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/7067964/pexels-photo-7067964.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Silver ghungroo payal anklet on ankle",
      },
    ],
    isPublished: true,
    tags: ["payal", "ghungroo", "anklet"],
  },
  {
    name: "Delicate Chain Anklet (Pair)",
    description:
      "A pair of fine rhodium-finish chain anklets with a single charm each — subtle enough to wear with sandals every day.",
    price: 900,
    countInStock: 40,
    sku: "NQS-ANKL-002",
    category: "Anklets",
    brand: "Naqsh",
    material: ["Rhodium"],
    occasion: ["Casual"],
    color: ["Silver"],
    size: ["Adjustable"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/2859334/pexels-photo-2859334.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Delicate chain anklet pair on feet",
      },
    ],
    isPublished: true,
    tags: ["anklet", "chain", "everyday"],
  },

  // ---------- Clutches & Evening Bags ----------
  {
    name: "Embellished Bridal Clutch",
    description:
      "A structured box clutch in deep maroon velvet, hand-embellished with gold beadwork and stones — sized to hold the essentials through a full baraat.",
    price: 3200,
    discountPrice: 2799,
    countInStock: 14,
    sku: "NQS-CLTC-001",
    category: "Clutches & Evening Bags",
    brand: "Naqsh",
    material: ["Velvet", "Stone Studded"],
    occasion: ["Bridal", "Festive/Eid"],
    color: ["Maroon", "Gold"],
    collections: "Bridal Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/20591024/pexels-photo-20591024.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Embellished maroon and gold bridal clutch",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["clutch", "bridal", "embellished"],
  },
  {
    name: "Satin Evening Clutch",
    description:
      "A soft satin envelope clutch with a slim gold chain strap — an easy grab-and-go for wedding season dinners and receptions.",
    price: 2600,
    countInStock: 24,
    sku: "NQS-CLTC-002",
    category: "Clutches & Evening Bags",
    brand: "Naqsh",
    material: ["Satin"],
    occasion: ["Party Wear", "Formal"],
    color: ["Emerald"],
    collections: "Party Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/9392091/pexels-photo-9392091.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Woman holding a satin evening clutch",
      },
    ],
    isPublished: true,
    tags: ["clutch", "satin", "evening"],
  },
  {
    name: "Beaded Box Clutch",
    description:
      "A compact hard-shell box clutch, fully hand-beaded in black and gold, with a detachable chain — doubles as a sling for a night out.",
    price: 2900,
    countInStock: 17,
    sku: "NQS-CLTC-003",
    category: "Clutches & Evening Bags",
    brand: "Naqsh",
    material: ["Beaded"],
    occasion: ["Formal", "Party Wear"],
    color: ["Black", "Gold"],
    collections: "Party Edit",
    images: [
      {
        url: "https://images.pexels.com/photos/3808249/pexels-photo-3808249.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Beaded black and gold box clutch",
      },
    ],
    isPublished: true,
    tags: ["clutch", "beaded", "box-clutch"],
  },

  // ---------- Jewelry Organizers ----------
  {
    name: "Velvet Jewelry Box (3-Tier)",
    description:
      "A three-tier velvet-lined jewellery box with a mirrored lid, ring rolls, and a lockable clasp — enough compartments for a full bridal collection.",
    price: 2200,
    countInStock: 20,
    sku: "NQS-ORGN-001",
    category: "Jewelry Organizers",
    brand: "Naqsh",
    material: ["Velvet"],
    occasion: ["Casual"],
    color: ["Maroon"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/7585954/pexels-photo-7585954.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Pink velvet three-tier jewelry box",
      },
    ],
    isFeatured: true,
    isPublished: true,
    tags: ["organizer", "jewelry-box", "velvet"],
  },
  {
    name: "Travel Jewelry Roll Organizer",
    description:
      "A compact roll-up organizer in faux leather with soft pockets for earrings, rings, and a bangle loop — built for the wedding-season suitcase.",
    price: 1400,
    countInStock: 34,
    sku: "NQS-ORGN-002",
    category: "Jewelry Organizers",
    brand: "Naqsh",
    material: ["Faux Leather"],
    occasion: ["Casual"],
    color: ["Blush"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/7679657/pexels-photo-7679657.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Travel jewelry roll organizer with accessories",
      },
    ],
    isPublished: true,
    tags: ["organizer", "travel", "roll"],
  },
  {
    name: "Mirrored Jewelry Armoire",
    description:
      "A standing tabletop armoire with a mirrored front door, hook rows for necklaces, and felt-lined drawers for rings and earrings.",
    price: 5500,
    countInStock: 9,
    sku: "NQS-ORGN-003",
    category: "Jewelry Organizers",
    brand: "Naqsh",
    material: ["Wood", "Mirror"],
    occasion: ["Casual"],
    color: ["White"],
    collections: "Everyday Luxe",
    images: [
      {
        url: "https://images.pexels.com/photos/16242338/pexels-photo-16242338.jpeg?auto=compress&cs=tinysrgb&w=900",
        altText: "Mirrored jewelry armoire with earrings inside",
      },
    ],
    isPublished: true,
    tags: ["organizer", "armoire", "storage"],
  },
];

module.exports = products;
