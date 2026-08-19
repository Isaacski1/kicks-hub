/* ==========================================================================
   KICKSHUB — SHARED UTILITIES
   -------------------------------------------------------------------------
   Used by every page: header/footer chrome, search, mobile menu, toasts,
   product cards + quick add, star ratings, price formatting, WhatsApp
   links and scroll reveals. No business logic is duplicated elsewhere.
   ========================================================================== */

/* ---------- Tiny DOM helpers ---------- */
const U = {
  $(sel, root = document) {
    return root.querySelector(sel);
  },
  $$(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  },
  esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  },
  qsParam(name) {
    return new URLSearchParams(location.search).get(name);
  },
  debounce(fn, ms = 220) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }
};

/* ---------- Price formatting (one place) ---------- */
U.formatPrice = (amount, useCode = false) => {
  const n = Number(amount).toLocaleString("en-GH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
  return useCode
    ? `${STORE_CONFIG.currency} ${n}`
    : `${STORE_CONFIG.currencySymbol} ${n}`;
};

/* ---------- WhatsApp link (number comes ONLY from config.js) ---------- */
U.wa = (text) =>
  `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

/* ---------- Icons ---------- */
const SVG_OPEN =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';

const ICONS = {
  search: `${SVG_OPEN}<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>`,
  bag: `${SVG_OPEN}<path d="M6.3 8h11.4l-.9 12a1 1 0 0 1-1 .9H8.2a1 1 0 0 1-1-.9l-.9-12z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>`,
  menu: `${SVG_OPEN}<path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `${SVG_OPEN}<path d="M6 6l12 12M18 6L6 18"/></svg>`,
  plus: `${SVG_OPEN}<path d="M12 5v14M5 12h14"/></svg>`,
  minus: `${SVG_OPEN}<path d="M5 12h14"/></svg>`,
  trash: `${SVG_OPEN}<path d="M4 7h16M9.5 7V5.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7m3.2 0l-.8 12a1 1 0 0 1-1 .9H8.1a1 1 0 0 1-1-.9L6.3 7"/><path d="M10 11v5.5M14 11v5.5"/></svg>`,
  arrow: `${SVG_OPEN}<path d="M4 12h15m0 0l-6-6m6 6l-6 6"/></svg>`,
  check: `${SVG_OPEN}<path d="M4.5 12.5l5 5 10-11"/></svg>`,
  chevron: `${SVG_OPEN}<path d="M6 9l6 6 6-6"/></svg>`,
  truck: `${SVG_OPEN}<path d="M2 7h12v9H2z"/><path d="M14 10h3.5L21 13v3h-7"/><circle cx="6.5" cy="18" r="1.7"/><circle cx="16.5" cy="18" r="1.7"/></svg>`,
  shield: `${SVG_OPEN}<path d="M12 3l7 2.6v5.1c0 4.5-3 7.9-7 9.8-4-1.9-7-5.3-7-9.8V5.6L12 3z"/><path d="M9 11.6l2.2 2.2 4.3-4.4"/></svg>`,
  headset: `${SVG_OPEN}<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.6"/><rect x="17" y="14" width="4" height="6" rx="1.6"/></svg>`,
  pin: `${SVG_OPEN}<path d="M12 21s-6.5-5.4-6.5-10a6.5 6.5 0 0 1 13 0c0 4.6-6.5 10-6.5 10z"/><circle cx="12" cy="10.5" r="2.3"/></svg>`,
  clock: `${SVG_OPEN}<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`,
  mail: `${SVG_OPEN}<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>`,
  cash: `${SVG_OPEN}<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.2 10v.01M17.8 14v.01"/></svg>`,
  phone: `${SVG_OPEN}<path d="M5 4h4l1.6 4.6L8.2 10a12.5 12.5 0 0 0 5.8 5.8l1.4-2.4L20 15v4a1.6 1.6 0 0 1-1.8 1.6C10.2 19.8 4.2 13.8 3.4 5.8A1.6 1.6 0 0 1 5 4z"/></svg>`,
  box: `${SVG_OPEN}<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>`,
  info: `${SVG_OPEN}<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.01"/></svg>`,
  instagram: `${SVG_OPEN}<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8v.01"/></svg>`,
  tiktok: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.1 1.8 3.6 3.9 3.8v3c-1.5 0-2.8-.5-3.9-1.3v6.3a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.1a3 3 0 1 0 2 2.8V3h3z"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h3.6l4.5 5.9L17.3 4H20l-6.4 7.5L20.5 20h-3.6l-4.9-6.4L6.4 20H3.7l7-8L4 4z"/></svg>`,
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.2h2.6l.4-3h-3V8.9c0-.9.3-1.5 1.6-1.5h1.5V4.7c-.3 0-1.2-.1-2.2-.1-2.2 0-3.9 1.4-3.9 3.9v2.3H8v3h2.5V21h3z"/></svg>`,
  whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.7.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.27-.2-.57-.34zM12.05 21.7h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.89-9.89 9.89zm8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.44h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.48-8.4z"/></svg>`
};

U.icon = (name, cls = "ico") =>
  `<span class="${cls}" aria-hidden="true">${ICONS[name] || ""}</span>`;

/* ---------- Star rating ---------- */
U.stars = (rating) => {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    `<span class="stars" role="img" aria-label="Rated ${rating} out of 5 stars">` +
    `<span aria-hidden="true">★★★★★</span>` +
    `<span class="stars-fill" aria-hidden="true" style="width:${pct}%">★★★★★</span>` +
    `</span>`
  );
};

/* ---------- Toast notifications (no alert()) ---------- */
function ensureToastWrap() {
  let wrap = U.$(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }
  return wrap;
}

U.toast = (message, type = "success", action = null) => {
  const wrap = ensureToastWrap();
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.setAttribute("role", "status");
  const ic = type === "error" ? "close" : type === "info" ? "info" : "check";
  el.innerHTML =
    `<span class="toast-icon">${U.icon(ic, "ico ico-sm")}</span>` +
    `<span class="toast-msg">${U.esc(message)}</span>` +
    (action ? `<a class="toast-link" href="${action.href}">${U.esc(action.label)} →</a>` : "");
  wrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 320);
  }, 3400);
};

/* ---------- Cart badge ---------- */
U.updateCartBadge = () => {
  const n = typeof Cart !== "undefined" ? Cart.count() : 0;
  U.$$(".cart-count").forEach((el) => {
    el.textContent = n;
    el.style.display = n > 0 ? "grid" : "none";
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  });
};

/* ---------- Image fallback (no broken images) ---------- */
U.FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><rect width="900" height="900" fill="#ece9e0"/><text x="450" y="470" font-family="Arial" font-size="44" font-weight="bold" fill="#6e6b62" text-anchor="middle">KicksHub</text></svg>`
  );

U.imgErr = `onerror="this.onerror=null;this.src=U.FALLBACK_IMG"`;

/* ---------- Product card (shared by home, shop, PDP) ---------- */
U.productCard = (p) => {
  const badge =
    p.badge === "new"
      ? `<span class="badge badge-new">NEW</span>`
      : p.oldPrice
      ? `<span class="badge badge-sale">SALE</span>`
      : "";
  const sizes = p.sizes
    .map((s) => `<button type="button" class="size-pill size-sm" data-size="${s}">${s}</button>`)
    .join("");
  const old = p.oldPrice ? `<s>${U.formatPrice(p.oldPrice)}</s>` : "";
  return `
  <article class="p-card" data-id="${p.id}" data-reveal>
    <div class="p-media">
      <img src="${p.image}" alt="${U.esc(p.name)} — ${U.esc(p.category)} sneaker" loading="lazy" ${U.imgErr}>
      <a class="p-media-link" href="product.html?id=${p.id}" aria-label="View ${U.esc(p.name)}"></a>
      ${badge}
      <div class="p-quick">
      <button type="button" class="p-quick-btn" aria-expanded="false">
        ${U.icon("bag", "ico ico-sm")} Quick add
      </button>
      <div class="p-quick-sizes" hidden>
        <span class="qs-label">Pick a size (EU)</span>${sizes}
      </div>
      </div>
    </div>
    <div class="p-body">
      <span class="p-cat">${U.esc(p.category)} · ${U.esc(p.gender)}</span>
      <h3 class="p-name"><a href="product.html?id=${p.id}">${U.esc(p.name)}</a></h3>
      <div class="p-rate">${U.stars(p.rating)}<span class="mono">${p.rating.toFixed(1)} (${p.reviews})</span></div>
      <div class="p-price">${U.formatPrice(p.price)}${old}</div>
    </div>
  </article>`;
};

function closeAllQuickAdds() {
  U.$$(".p-quick.open").forEach((q) => {
    q.classList.remove("open");
    const box = q.querySelector(".p-quick-sizes");
    if (box) box.hidden = true;
    const btn = q.querySelector(".p-quick-btn");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("is-picking");
      btn.innerHTML = `${U.icon("bag", "ico ico-sm")} Quick add`;
    }
  });
}

/* Adds to cart from any grid card. Size is required, so a product with
   several sizes opens a size tray first; picking a size completes the add. */
U.quickAdd = (product, size) => {
  Cart.add(product, size);
  U.updateCartBadge();
  U.toast(`${product.name} (EU ${size}) added to cart`, "success", {
    label: "View cart",
    href: "cart.html"
  });
};

/**
 * Event delegation on the grid container: works for cards rendered now or
 * re-rendered later (search/filter), and survives clicks landing on the
 * icon <svg> inside a button.
 */
U.bindQuickAdd = (root) => {
  if (!root || root.dataset.qaBound === "1") return;
  root.dataset.qaBound = "1";

  root.addEventListener("click", (e) => {
    const card = e.target.closest(".p-card");
    if (!card) return;
    const p = P.byId(Number(card.dataset.id));
    if (!p) return;

    const q = U.$(".p-quick", card);
    const btn = U.$(".p-quick-btn", q);
    const box = U.$(".p-quick-sizes", q);

    /* 2) A size was chosen → add it to the cart */
    const pill = e.target.closest(".size-pill");
    if (pill && q.contains(pill)) {
      e.preventDefault();
      e.stopPropagation();
      U.quickAdd(p, Number(pill.dataset.size));
      closeAllQuickAdds();
      return;
    }

    /* 1) "Quick add" pressed */
    if (e.target.closest(".p-quick-btn")) {
      e.preventDefault();
      e.stopPropagation();

      /* Only one size available → add straight away, no tray needed */
      if (p.sizes.length === 1) {
        U.quickAdd(p, p.sizes[0]);
        return;
      }

      const isOpen = q.classList.contains("open");
      closeAllQuickAdds();
      if (!isOpen) {
        q.classList.add("open");
        box.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.classList.add("is-picking");
        btn.innerHTML = `${U.icon("arrow", "ico ico-sm")} Choose your size`;
      }
    }
  });
};

U.renderGrid = (container, list) => {
  container.innerHTML = list.map(U.productCard).join("");
  U.$$(".p-card", container).forEach((c, i) => c.style.setProperty("--d", `${(i % 4) * 70}ms`));
  U.bindQuickAdd(container);
  U.reveal();
};

/* ---------- Header / footer chrome (injected on every page) ---------- */
function logoHTML(cls = "logo") {
  const a = STORE_CONFIG.logoA || STORE_CONFIG.name;
  const b = STORE_CONFIG.logoB || "";
  return `<span class="${cls}">${U.esc(a)}${b ? `<span class="logo-accent">${U.esc(b)}</span>` : ""}</span>`;
}

function headerHTML(active) {
  const catLinks = STORE_CONFIG.categories
    .map((c) => `<a class="dd-link" href="shop.html?category=${encodeURIComponent(c)}">${U.esc(c)}</a>`)
    .join("");
  const navLink = (key, label, href) =>
    `<a class="nav-link${active === key ? " active" : ""}" href="${href}"${
      active === key ? ' aria-current="page"' : ""
    }>${label}</a>`;

  return `
  <div class="topbar">
    <div class="container topbar-in">
      <span><b>New drops every Friday</b> — order via WhatsApp, pay on delivery</span>
      <span class="topbar-right">Serving ${U.esc(STORE_CONFIG.citiesServed)}</span>
    </div>
  </div>
  <header class="header">
    <div class="container header-in">
      <a class="logo" href="index.html" aria-label="${U.esc(STORE_CONFIG.name)} — home">${logoHTML()}</a>
      <nav class="nav" aria-label="Main navigation">
        ${navLink("home", "Home", "index.html")}
        ${navLink("shop", "Shop", "shop.html")}
        <div class="dropdown">
          <button type="button" class="dd-btn" aria-haspopup="true" aria-expanded="false">
            Categories ${U.icon("chevron", "ico ico-sm")}
          </button>
          <div class="dd-panel">${catLinks}</div>
        </div>
        ${navLink("about", "About", "about.html")}
        ${navLink("contact", "Contact", "contact.html")}
      </nav>
      <div class="header-actions">
        <button type="button" class="icon-btn" id="searchBtn" aria-label="Search products" aria-expanded="false">${U.icon("search")}</button>
        <a class="icon-btn" href="cart.html" aria-label="View shopping cart">${U.icon("bag")}<span class="cart-count" aria-live="polite">0</span></a>
        <button type="button" class="icon-btn burger" id="menuBtn" aria-label="Open menu" aria-expanded="false">${U.icon("menu")}</button>
      </div>
    </div>
    <div class="search-panel" id="searchPanel" hidden>
      <div class="container">
        <form class="search-form" id="searchForm" role="search">
          <label class="sr-only" for="searchInput">Search products</label>
          <input id="searchInput" type="search" placeholder="Search sneakers, categories…" autocomplete="off">
          <button class="btn btn-primary btn-sm" type="submit">Search</button>
        </form>
      </div>
    </div>
  </header>
  <aside class="mobile-menu" id="mobileMenu" aria-hidden="true" aria-label="Menu">
    <div class="mm-head">
      <a class="logo" href="index.html">${logoHTML()}</a>
      <button type="button" class="icon-btn" id="mmClose" aria-label="Close menu">${U.icon("close")}</button>
    </div>
    <nav class="mm-nav" aria-label="Mobile navigation">
      <a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
      <p class="mm-label">Shop by category</p>
      <div class="mm-cats">
        ${STORE_CONFIG.categories
          .map((c) => `<a href="shop.html?category=${encodeURIComponent(c)}">${U.esc(c)}</a>`)
          .join("")}
      </div>
    </nav>
    <div class="mm-foot">
      <a class="btn btn-primary btn-block" href="cart.html">${U.icon("bag", "ico ico-sm")} Cart <span class="cart-count" style="position:static;margin-left:6px">0</span></a>
      <a class="mm-wa" href="${U.wa(`Hello ${STORE_CONFIG.name}, I'd like to ask about your sneakers.`)}" target="_blank" rel="noopener">${U.icon("whatsapp", "ico ico-sm")} Chat on WhatsApp</a>
    </div>
  </aside>
  <div class="overlay" id="menuOverlay"></div>`;
}

function footerHTML() {
  const catLinks = STORE_CONFIG.categories
    .map((c) => `<a href="shop.html?category=${encodeURIComponent(c)}">${U.esc(c)}</a>`)
    .join("");
  return `
  <footer class="footer" id="contact">
    <div class="container foot-grid">
      <div class="foot-brand">
        <a class="logo logo-foot" href="index.html">${logoHTML("logo")}</a>
        <p>${U.esc(STORE_CONFIG.description)}</p>
        <div class="foot-social">
          <a href="${U.esc(STORE_CONFIG.socials.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${U.icon("instagram")}</a>
          <a href="${U.esc(STORE_CONFIG.socials.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok">${U.icon("tiktok")}</a>
          <a href="${U.esc(STORE_CONFIG.socials.x)}" target="_blank" rel="noopener" aria-label="X (Twitter)">${U.icon("x")}</a>
          <a href="${U.esc(STORE_CONFIG.socials.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${U.icon("facebook")}</a>
        </div>
      </div>
      <div class="foot-col">
        <h4>Shop</h4>
        <a href="shop.html">All Products</a>
        ${catLinks}
      </div>
      <div class="foot-col">
        <h4>Help</h4>
        <a href="cart.html">Your Cart</a>
        <a href="about.html">About Us</a>
        <a href="contact.html">Contact Us</a>
        <a href="${U.wa(`Hello ${STORE_CONFIG.name}, I'd like to track my order.`)}" target="_blank" rel="noopener">Track My Order</a>
        <a href="${U.wa(`Hello ${STORE_CONFIG.name}, I'd like to know about your returns policy.`)}" target="_blank" rel="noopener">Returns &amp; Exchange</a>
        <a href="${U.wa(`Hello ${STORE_CONFIG.name}, I have a question.`)}" target="_blank" rel="noopener">FAQs</a>
      </div>
      <div class="foot-col foot-contact">
        <h4>Contact</h4>
        <p>${U.icon("pin", "ico ico-sm")} ${U.esc(STORE_CONFIG.address)}</p>
        ${
          STORE_CONFIG.phoneDisplay
            ? `<p>${U.icon("phone", "ico ico-sm")} <a class="foot-inline-link" href="tel:+${STORE_CONFIG.whatsappNumber}">${U.esc(STORE_CONFIG.phoneDisplay)}</a></p>`
            : ""
        }
        <p>${U.icon("mail", "ico ico-sm")} ${U.esc(STORE_CONFIG.email)}</p>
        <p>${U.icon("clock", "ico ico-sm")} ${U.esc(STORE_CONFIG.hours)}</p>
        <a class="foot-wa" href="${U.wa(`Hello ${STORE_CONFIG.name}, I'd like to ask about your sneakers.`)}" target="_blank" rel="noopener" aria-label="Chat with ${U.esc(STORE_CONFIG.name)} on WhatsApp">
          <span class="foot-wa-ic" aria-hidden="true">${ICONS.whatsapp}</span>
          <span class="foot-wa-txt">
            <strong>Chat on WhatsApp</strong>
            <span>Usually replies in minutes</span>
          </span>
          <span class="foot-wa-arrow" aria-hidden="true">${U.icon("arrow", "ico ico-sm")}</span>
        </a>
      </div>
    </div>
    <div class="foot-bottom">
      <div class="container foot-bottom-in">
        <span>© ${new Date().getFullYear()} ${U.esc(STORE_CONFIG.name)}. All rights reserved.</span>
        <span class="mono">Proudly serving ${U.esc(STORE_CONFIG.citiesServed)} &amp; beyond</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- Chrome mounting + shared page behaviours ---------- */
U.mountChrome = () => {
  const slot = U.$("#site-header");
  if (slot) slot.innerHTML = headerHTML(slot.dataset.active || "");
  const fslot = U.$("#site-footer");
  if (fslot) fslot.innerHTML = footerHTML();

  /* Mobile menu */
  const mm = U.$("#mobileMenu");
  const ov = U.$("#menuOverlay");
  const menuBtn = U.$("#menuBtn");
  const setMenu = (open) => {
    if (!mm) return;
    mm.classList.toggle("open", open);
    mm.setAttribute("aria-hidden", String(!open));
    ov.classList.toggle("show", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (menuBtn) menuBtn.addEventListener("click", () => setMenu(true));
  if (ov) ov.addEventListener("click", () => setMenu(false));
  const mmClose = U.$("#mmClose");
  if (mmClose) mmClose.addEventListener("click", () => setMenu(false));

  /* Header search */
  const searchBtn = U.$("#searchBtn");
  const panel = U.$("#searchPanel");
  const form = U.$("#searchForm");
  const input = U.$("#searchInput");
  if (searchBtn && panel) {
    searchBtn.addEventListener("click", () => {
      const show = panel.hidden;
      panel.hidden = !show;
      searchBtn.setAttribute("aria-expanded", String(show));
      if (show) input.focus();
    });
  }
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim();
      panel.hidden = true;
      if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
      if (v) location.href = `shop.html?q=${encodeURIComponent(v)}`;
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
      if (panel && !panel.hidden) {
        panel.hidden = true;
        if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
      }
      closeAllQuickAdds();
    }
  });

  /* Close quick-add size popovers on outside click */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".p-quick")) closeAllQuickAdds();
  });

  /* Static WhatsApp deep links bound from config (single source of truth) */
  U.$$('a[data-wa]').forEach((a) => {
    a.href = U.wa(a.dataset.wa);
    if (!a.hasAttribute("target")) a.target = "_blank";
    a.rel = "noopener";
  });

  U.updateCartBadge();

  /* Cross-page anchors (e.g. shop.html → index.html#why-us) */
  if (location.hash) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }
};

/* ---------- Scroll reveal ---------- */
U.reveal = () => {
  const els = U.$$("[data-reveal]:not(.in)");
  if (!els.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.1 }
  );
  els.forEach((el) => io.observe(el));
};

document.addEventListener("DOMContentLoaded", () => {
  U.mountChrome();
  U.reveal();
});
