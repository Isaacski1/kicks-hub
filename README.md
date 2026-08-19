# KicksHub — E-commerce Storefront Prototype

A polished, reusable **single-page-app-style e-commerce prototype** built for sales demonstrations with Ghanaian businesses.

**Stack:** HTML5 · CSS3 · Vanilla JavaScript · `localStorage`. No frameworks, no build step, no backend.

Customer journey:

```
Homepage → Shop → Search/Filter/Sort → Product Details
→ Select Size & Quantity → Add to Cart → Cart (persistent)
→ Checkout → Customer Details → Order via WhatsApp ✅
```

---

## Run it

**Option A — just open it**

Double-click `index.html`. That's it. The site works from the file system.

**Option B — local server (recommended for testing)**

```bash
# from the project folder
python3 -m http.server 8080
# then open http://localhost:8080
```

#### Troubleshooting: "Not found: /index.html"

That error comes from the web **server**, not the site. It means the server's
root folder doesn't directly contain `index.html`. Fix it by pointing the
server at the right folder:

- **Right directory** — `cd` into the folder that *directly contains*
  `index.html`, *then* start the server.
- **Nested folder** — if the project is nested (e.g. `downloads/ecommerce-demo/`)
  and the server runs from the parent, include the folder in the URL:
  `http://localhost:8080/ecommerce-demo/index.html`
- **VS Code Live Server** — if you opened the parent folder, the URL becomes
  `http://127.0.0.1:5500/<folder>/index.html`. Easier: right-click `index.html`
  in the Explorer → "Open with Live Server".
- **No server at all** — just double-click `index.html`. It works from the
  file system with everything enabled.

---

## Folder structure

```
ecommerce-demo/
├── index.html          # Homepage
├── about.html          # About: story, stats, how ordering works, promise
├── contact.html        # Contact: WhatsApp/call/email cards, message form, FAQ
├── shop.html           # Catalog: search, filters, sorting
├── product.html        # Product details (product.html?id=3)
├── cart.html           # Shopping cart (localStorage)
├── checkout.html       # Checkout + WhatsApp order
│
├── css/
│   ├── style.css       # Design tokens, layout, header, hero, footer
│   ├── components.css  # Product cards, cart, forms, toasts, PDP
│   └── responsive.css  # 1080 / 960 / 768 / 640 / 400 breakpoints
│
├── js/
│   ├── config.js       # ⭐ ALL business information lives here
│   ├── products.js     # ⭐ ALL product data + catalog query helpers
│   ├── utils.js        # Shared: header/footer, toasts, cards, WhatsApp
│   ├── cart.js         # Cart engine (single source of truth for totals)
│   ├── home.js         # Homepage rendering
│   ├── shop.js         # Search / filter / sort logic
│   ├── product.js      # Product details page
│   ├── contact.js      # Contact details + message-to-WhatsApp form
│   └── checkout.js     # Validation + WhatsApp message builder
│
└── assets/images/      # Drop local images here if you stop using URLs
```

Architecture rule: business logic is **never duplicated**. Prices come from
`products.js`, cart math lives only in `cart.js`, and everything brand-related
lives only in `config.js`.

---

## Customization guide (for a new client)

### 1. Change the store name, tagline & contact info

Edit `js/config.js` — nothing else:

```js
const STORE_CONFIG = {
  name: "Jutta Shoes",
  tagline: "Step Into Comfort.",
  heroLine1: "Step Into Comfort.",   // hero headline line 1
  heroLine2: "Delivered Fast.",      // hero headline line 2
  currency: "GHS",
  currencySymbol: "GH₵",
  whatsappNumber: "233244123456",    // ← client's WhatsApp, digits only
  email: "hello@juttashoes.com",
  address: "Kantamanto Road — Accra, Ghana",
  hours: "Mon–Sat, 9:00 – 20:00",
  deliveryFee: 25,
  categories: ["Sneakers", "Running", "Casual"],
  ...
};
```

The name in `config.js` drives the header logo, footer, "Hello **{name}**"
in WhatsApp messages, and page titles.

> For the hero headline, also update `heroLine1` / `heroLine2` in
> `js/config.js` **and** the two lines in the `<h1>` on `index.html`
> (or simply replace that text manually — it's the only visible copy spot).

### 2. Change the WhatsApp number

Two lines in `js/config.js` — the dialling number and the on-screen version:

```js
whatsappNumber: "233549175604",      // digits only: country code + number
phoneDisplay:   "+233 54 917 5604",  // shown in the footer contact block
```

`whatsappNumber` must be **international format, digits only** — no `+`, no
spaces, no dashes, and no leading `0`. A Ghana number `054 917 5604` becomes
`233549175604` (drop the `0`, prefix `233`).

Every WhatsApp touchpoint reads from this one value: the checkout order
button, the footer CTA, the mobile menu, the "source a sneaker" link on the
shop page and the product-page perks.

### 3. Add / edit products

All products live in `js/products.js`:

```js
{
  id: 15,                          // unique number
  name: "Kumasi Knit Runner",
  price: 1150,                      // in GHS
  oldPrice: 1400,                   // null if not on sale (shows SALE badge)
  category: "Running",              // must match a category in config.js
  gender: "Women",                  // "Men" | "Women" | "Unisex"
  sizes: [36, 37, 38, 39, 40, 41],  // EU sizes
  image: "https://images.pexels.com/...jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  images: ["...main", "...second angle"], // optional thumbnails
  rating: 4.7,
  reviews: 64,
  featured: false,                  // true = shown on homepage
  badge: "new",                     // "new" | null
  added: "2026-01-20",              // used by the "Newest" sort
  description: "One or two honest sentences about the shoe.",
  details: [["Upper", "Engineered knit"], ["Sole", "EVA foam"], ["Style", "KH-0015"]]
}
```

Product images: any direct `.jpg/.png` URL (Pexels/Unsplash work well) or a
local file, e.g. `"assets/images/my-shoe.jpg"`. Square crops look best.

### 4. Change the delivery fee

```js
deliveryFee: 30,          // flat fee in GHS
freeDeliveryOver: 0,      // set to e.g. 1500 for "free over GH₵ 1,500"
```

Cart, checkout and the WhatsApp message recalculate automatically.

### 5. Change categories

Edit the `categories` array in `config.js`. The nav dropdown, the shop filter
chips, the homepage category cards and the footer all update automatically.
Category card images are mapped in `js/products.js` → `CATEGORY_IMAGES`
(add an entry for a brand-new category).

### 6. Change the brand colors / fonts

All in `css/style.css`, top of file:

```css
:root {
  --ink: #141519;      /* main dark   */
  --paper: #f6f4ee;    /* page bg     */
  --volt: #d8f23a;     /* accent      */
  --font-display: "Anton";
  --font-body: "Manrope";
  --font-mono: "Space Mono";
}
```

Fonts are loaded from Google Fonts in each HTML `<head>` — swap the
`family=` values in the `<link>` tag to re-theme typography.

---

## How WhatsApp ordering works

On checkout, `js/checkout.js` builds this message (numbers from `config.js`
and `cart.js` — nothing hardcoded) and opens
`https://wa.me/{whatsappNumber}?text={encoded}`:

```
Hello KicksHub,

I would like to place an order.

Order:
1. Air Max 90 Retro
Size: 42
Quantity: 1
Price: GHS 850

Subtotal: GHS 850
Delivery: GHS 30
Total: GHS 880

Customer:
Name: John Doe
Phone: 0241234567
Location: Accra
Address: 15 Oxford Street, Osu
Payment: Cash on Delivery
```

The client just opens the chat and taps **Send**. No payment gateway needed
for the prototype — online payment (e.g. Paystack) is a planned upgrade and
is clearly labelled "Coming soon" on the checkout page.

---

## Demo / testing checklist

- [ ] Homepage loads, featured products + categories render
- [ ] Shop: search (no reload), category chips, price filter, sorting
- [ ] Product page: size required, quantity, add to cart, buy now
- [ ] Cart: persists after refresh, qty +/-, remove, totals correct
- [ ] Checkout: validation errors, then WhatsApp opens with full order
- [ ] Empty cart / empty search / unknown product states
- [ ] Mobile nav, 320–414px layout, desktop 1024+ layout
- [ ] No broken images, no console errors

## Prototype notes (for your demo talk)

- Cart uses `localStorage` — data stays on the customer's device only.
- No accounts, no inventory, no online payment: by design, on purpose.
- When a client signs: new `config.js`, new `products.js`, maybe new brand
  colors → their store, built in minutes from this foundation.
