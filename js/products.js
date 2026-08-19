/* ==========================================================================
   KICKSHUB — PRODUCT DATA
   -------------------------------------------------------------------------
   ALL products live here. Add, edit or remove products freely.
   - category  must match one of STORE_CONFIG.categories (or Men's/Women's)
   - gender    "Men" | "Women" | "Unisex" (powers the Men's/Women's filters)
   - oldPrice  set a number to show a SALE badge + strikethrough price
   - badge     "new" | null
   - images    optional second angle for product-page thumbnails
   ========================================================================== */

const IMG = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900`;

const IMG_WIDE = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700`;

const PRODUCTS = [
  {
    id: 1,
    name: "Air Max 90 Retro",
    price: 850,
    oldPrice: null,
    category: "Sneakers",
    gender: "Men",
    sizes: [39, 40, 41, 42, 43, 44, 45],
    image: IMG(11324548),
    images: [IMG(11324548), IMG(14525668)],
    rating: 4.8,
    reviews: 214,
    featured: true,
    badge: null,
    added: "2025-11-18",
    description:
      "The classic '90s silhouette with a cushioned Max Air heel and a clean white upper. It pairs with everything from denim to shorts — the pair you'll reach for every single week.",
    details: [["Upper", "Nubuck + mesh"], ["Sole", "Rubber cupsole"], ["Style no.", "KH-0001"]]
  },
  {
    id: 2,
    name: "Varsity High '85",
    price: 1450,
    oldPrice: null,
    category: "Basketball",
    gender: "Men",
    sizes: [40, 41, 42, 43, 44, 45],
    image: IMG(14279562),
    images: [IMG(14279562), IMG(7857501)],
    rating: 4.9,
    reviews: 167,
    featured: true,
    badge: null,
    added: "2025-11-02",
    description:
      "A high-top court icon rebuilt for the street. Padded collar, grippy herringbone outsole and that unmistakable vintage profile. Commanding presence, all-day comfort.",
    details: [["Upper", "Premium leather"], ["Sole", "Herringbone rubber"], ["Style no.", "KH-0002"]]
  },
  {
    id: 3,
    name: "Ultraboost Road",
    price: 1150,
    oldPrice: null,
    category: "Running",
    gender: "Unisex",
    sizes: [39, 40, 41, 42, 43, 44],
    image: IMG(1124466),
    images: [IMG(1124466), IMG(637076)],
    rating: 4.7,
    reviews: 198,
    featured: true,
    badge: null,
    added: "2025-12-10",
    description:
      "Our best-seller for daily training. Full-length responsive foam returns energy on every stride, while the knit upper keeps your foot cool through long Accra evenings.",
    details: [["Upper", "Primeknit"], ["Sole", "EVA boost foam"], ["Style no.", "KH-0003"]]
  },
  {
    id: 4,
    name: "Metro 87 Dad Shoe",
    price: 980,
    oldPrice: null,
    category: "Casual",
    gender: "Women",
    sizes: [36, 37, 38, 39, 40, 41],
    image: IMG(28645956),
    images: [IMG(28645956), IMG(4695175)],
    rating: 4.6,
    reviews: 84,
    featured: false,
    badge: null,
    added: "2025-10-22",
    description:
      "Chunky, confident and built to be noticed. Retro runner lines with a modern twist — the dad shoe that stopped being dad and started being everyone's favourite.",
    details: [["Upper", "Suede + textile"], ["Sole", "Chunky EVA"], ["Style no.", "KH-0004"]]
  },
  {
    id: 5,
    name: "Cloud Canvas Classic",
    price: 720,
    oldPrice: null,
    category: "Casual",
    gender: "Unisex",
    sizes: [36, 37, 38, 39, 40, 41, 42],
    image: IMG(8813317),
    images: [IMG(8813317), IMG(8003524)],
    rating: 4.5,
    reviews: 132,
    featured: false,
    badge: null,
    added: "2025-10-01",
    description:
      "The everyday essential. Lightweight canvas, gum-rubber sole and colours that go with your whole wardrobe. Simple, honest, timeless.",
    details: [["Upper", "Canvas"], ["Sole", "Gum rubber"], ["Style no.", "KH-0005"]]
  },
  {
    id: 6,
    name: "Nova Glide 2",
    price: 1100,
    oldPrice: null,
    category: "Running",
    gender: "Men",
    sizes: [40, 41, 42, 43, 44, 45],
    image: IMG(637076),
    images: [IMG(637076), IMG(1124466)],
    rating: 4.7,
    reviews: 59,
    featured: false,
    badge: "new",
    added: "2025-12-28",
    description:
      "A smooth, fast daily trainer with a rockered sole that rolls you forward. Fresh drop, fresh energy — perfect for tempo runs and easy 5Ks alike.",
    details: [["Upper", "Engineered mesh"], ["Sole", "Rockered EVA"], ["Style no.", "KH-0006"]]
  },
  {
    id: 7,
    name: "Elite Fly Racer",
    price: 1280,
    oldPrice: null,
    category: "Running",
    gender: "Women",
    sizes: [36, 37, 38, 39, 40],
    image: IMG(6864640),
    images: [IMG(6864640), IMG(3375910)],
    rating: 4.8,
    reviews: 73,
    featured: true,
    badge: "new",
    added: "2025-12-20",
    description:
      "Race-day legs, delivered. A feather-light flyknit shell over a stacky but stable plate-free foam midsole. Personal-bettery with street credibility.",
    details: [["Upper", "Flyknit"], ["Sole", "PEBA blend foam"], ["Style no.", "KH-0007"]]
  },
  {
    id: 8,
    name: "Court Legacy Low",
    price: 890,
    oldPrice: null,
    category: "Sneakers",
    gender: "Men",
    sizes: [39, 40, 41, 42, 43, 44],
    image: IMG(26852035),
    images: [IMG(26852035), IMG(33023120)],
    rating: 4.6,
    reviews: 145,
    featured: false,
    badge: null,
    added: "2025-09-20",
    description:
      "Minimal, monochrome and sharp enough for the boardroom or the block. Full-grain leather upper, low profile and zero fuss.",
    details: [["Upper", "Full-grain leather"], ["Sole", "Cupsole rubber"], ["Style no.", "KH-0008"]]
  },
  {
    id: 9,
    name: "Street Blazer Mid",
    price: 1050,
    oldPrice: 1300,
    category: "Basketball",
    gender: "Men",
    sizes: [40, 41, 42, 43, 44, 45],
    image: IMG(7857501),
    images: [IMG(7857501), IMG(14279562)],
    rating: 4.5,
    reviews: 96,
    featured: false,
    badge: null,
    added: "2025-09-05",
    description:
      "Mid-top street energy with padded ankle support and a grippy outsole. Built for the court, styled for everywhere after the buzzer.",
    details: [["Upper", "Leather + suede"], ["Sole", "Non-marking rubber"], ["Style no.", "KH-0009"]]
  },
  {
    id: 10,
    name: "Scarlet Sprint Knit",
    price: 1220,
    oldPrice: null,
    category: "Running",
    gender: "Women",
    sizes: [36, 37, 38, 39, 40, 41],
    image: IMG(14447345),
    images: [IMG(14447345)],
    rating: 4.6,
    reviews: 61,
    featured: false,
    badge: null,
    added: "2025-10-15",
    description:
      "A statement runner in bold scarlet. Breathable knit, responsive cushioning and a fit so good you'll forget you're laced in until the run ends.",
    details: [["Upper", "Breathable knit"], ["Sole", "EVA foam"], ["Style no.", "KH-0010"]]
  },
  {
    id: 11,
    name: "Petal Knit Trainer",
    price: 940,
    oldPrice: null,
    category: "Sneakers",
    gender: "Women",
    sizes: [36, 37, 38, 39, 40, 41],
    image: IMG(14525665),
    images: [IMG(14525665)],
    rating: 4.6,
    reviews: 48,
    featured: true,
    badge: "new",
    added: "2026-01-05",
    description:
      "Soft, sock-like knit around a sculpted pastel sole. Light enough to forget, pretty enough to stop traffic. The new everyday favourite.",
    details: [["Upper", "Sock knit"], ["Sole", "Sculpted foam"], ["Style no.", "KH-0011"]]
  },
  {
    id: 12,
    name: "Accra Leather Court",
    price: 1350,
    oldPrice: 1500,
    category: "Casual",
    gender: "Men",
    sizes: [39, 40, 41, 42, 43, 44, 45],
    image: IMG(14525666),
    images: [IMG(14525666)],
    rating: 4.8,
    reviews: 112,
    featured: true,
    badge: null,
    added: "2025-08-25",
    description:
      "Named after the city that inspired it. Rich leather, heritage court lines and a build meant to last seasons, not months. Made to be broken in, not broken.",
    details: [["Upper", "Top-grain leather"], ["Sole", "Vulcanised rubber"], ["Style no.", "KH-0012"]]
  },
  {
    id: 13,
    name: "Ocean Low Top",
    price: 820,
    oldPrice: 950,
    category: "Sneakers",
    gender: "Women",
    sizes: [36, 37, 38, 39, 40],
    image: IMG(14525668),
    images: [IMG(14525668)],
    rating: 4.5,
    reviews: 88,
    featured: false,
    badge: null,
    added: "2025-08-10",
    description:
      "Cool blue, low profile, endless outfits. A crisp minimalist low-top that keeps your look clean from Monday meetings to Saturday markets.",
    details: [["Upper", "Smooth leather"], ["Sole", "White rubber"], ["Style no.", "KH-0013"]]
  },
  {
    id: 14,
    name: "Turbo Dunk High",
    price: 1500,
    oldPrice: null,
    category: "Basketball",
    gender: "Men",
    sizes: [40, 41, 42, 43, 44, 45],
    image: IMG(11324546),
    images: [IMG(11324546)],
    rating: 4.9,
    reviews: 203,
    featured: true,
    badge: "new",
    added: "2026-01-12",
    description:
      "The newest arrival and already the most requested pair in the store. Bold high-top stance, turbo-charged cushioning and a silhouette that turns heads from Osu to Ahodwo.",
    details: [["Upper", "Leather + mesh"], ["Sole", "Cushioned heel unit"], ["Style no.", "KH-0014"]]
  }
];

/* Category card images (homepage). Add an entry for any new category. */
const CATEGORY_IMAGES = {
  "Sneakers": IMG_WIDE(13807630),
  "Running": IMG_WIDE(3375910),
  "Casual": IMG_WIDE(28144050),
  "Basketball": IMG_WIDE(28271086),
  "Men's": IMG_WIDE(9400753),
  "Women's": IMG_WIDE(4695175)
};

/* ---------- Catalog query helpers (single source of truth) ---------- */

function matchCategory(p, cat) {
  if (!cat || cat === "All") return true;
  if (cat === "Men's") return p.gender === "Men" || p.gender === "Unisex";
  if (cat === "Women's") return p.gender === "Women" || p.gender === "Unisex";
  return p.category === cat;
}

const P = {
  all: () => PRODUCTS.slice(),

  byId: (id) => PRODUCTS.find((p) => p.id === Number(id)) || null,

  featured: (n = 8) =>
    PRODUCTS.filter((p) => p.featured).sort((a, b) => b.rating - a.rating).slice(0, n),

  related: (p, n = 4) => {
    const score = (x) =>
      (x.category === p.category ? 2 : 0) + (x.gender === p.gender ? 1 : 0) + (x.featured ? 0.5 : 0);
    return PRODUCTS.filter((x) => x.id !== p.id).sort((a, b) => score(b) - score(a)).slice(0, n);
  },

  categoryCount: (cat) => PRODUCTS.filter((p) => matchCategory(p, cat)).length,

  /**
   * Central filter/sort. Used by shop.html.
   * { q, category, min, max, sort: 'featured'|'price-asc'|'price-desc'|'newest' }
   */
  filter: ({ q = "", category = "All", min = 0, max = Infinity, sort = "featured" } = {}) => {
    let list = PRODUCTS.filter((p) => matchCategory(p, category));
    if (q) {
      const s = q.toLowerCase();
      list = list.filter((p) =>
        `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(s)
      );
    }
    list = list.filter((p) => p.price >= min && p.price <= max);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => b.added.localeCompare(a.added));
        break;
      default:
        list.sort((a, b) => b.featured - a.featured || b.rating - a.rating);
    }
    return list;
  }
};
