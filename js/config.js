/* ==========================================================================
   KICKSHUB — STORE CONFIGURATION
   -------------------------------------------------------------------------
   THIS IS THE ONE PLACE TO REBRAND THE STORE.

   Change the values below and the whole site updates:
   header, footer, prices, cart totals, checkout and WhatsApp messages.

   Example — turning this store into "Jutta Shoes":
     name: "Jutta Shoes",
     tagline: "Step Into Comfort.",
     whatsappNumber: "233244123456",
   ========================================================================== */

const STORE_CONFIG = {
  /* ----- Identity ----- */
  name: "KicksHub",
  logoA: "KICKS", // logo first part (plain text)
  logoB: "HUB",   // logo second part (shown on the volt accent box)
  tagline: "Premium Sneakers. Simple Shopping.",
  description:
    "Premium sneakers delivered across Ghana. Browse online, order on WhatsApp, pay on delivery.",
  heroLine1: "Premium Sneakers.",
  heroLine2: "Simple Shopping.",

  /* ----- Money ----- */
  currency: "GHS", // used in WhatsApp order messages → "GHS 850"
  currencySymbol: "GH₵", // used on screen → "GH₵ 850"

  /* ----- WhatsApp (THE order channel) -----
     International format, digits only. No "+", no spaces, no dashes. */
  whatsappNumber: "233549175604",

  /* Human-readable version shown on screen (footer contact block). */
  phoneDisplay: "+233 54 917 5604",

  /* ----- Contact ----- */
  email: "hello@kickshub.com",
  address: "Oxford Street, Osu — Accra, Ghana",
  hours: "Mon–Sat, 9:00 – 21:00",
  citiesServed: "Accra · Kumasi · Takoradi",

  /* ----- Delivery ----- */
  deliveryFee: 30, // flat delivery fee in GHS
  freeDeliveryOver: 0, // e.g. 1500 = free delivery over GH₵ 1,500 (0 = off)
  deliveryInfo: "24–48 hours in Accra · 2–4 days nationwide",

  /* ----- Catalog structure -----
     Drives the nav dropdown, shop filters, homepage cards and footer.
     "Men's" / "Women's" filter by the product's gender field. */
  categories: ["Sneakers", "Running", "Casual", "Basketball", "Men's", "Women's"],

  /* ----- Social links (change per client) ----- */
  socials: {
    instagram: "https://instagram.com/",
    tiktok: "https://tiktok.com/",
    x: "https://x.com/",
    facebook: "https://facebook.com/"
  }
};
