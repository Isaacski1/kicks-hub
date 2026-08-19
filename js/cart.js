/* ==========================================================================
   KICKSHUB — CART ENGINE + CART PAGE
   -------------------------------------------------------------------------
   The ONLY place cart math exists. Every page (badge, cart, checkout,
   WhatsApp message) reads totals from here.
   Persistence: localStorage (survives refresh, per-device, no backend).
   ========================================================================== */

const Cart = (() => {
  const KEY = "kickshub_cart_v1";
  const MAX_QTY = 10;

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(rows) {
    try {
      localStorage.setItem(KEY, JSON.stringify(rows));
    } catch {
      /* storage unavailable — cart still works for the session */
    }
  }

  /** Cart rows resolved against live product data. */
  function items() {
    return load()
      .map((row) => {
        const product = P.byId(row.id);
        if (!product) return null;
        return {
          key: row.key,
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          size: row.size,
          qty: row.qty,
          product
        };
      })
      .filter(Boolean);
  }

  function add(product, size, qty = 1) {
    const rows = load();
    const key = `${product.id}_${size}`;
    const found = rows.find((r) => r.key === key);
    if (found) found.qty = Math.min(found.qty + qty, MAX_QTY);
    else rows.push({ key, id: product.id, size, qty: Math.min(qty, MAX_QTY) });
    save(rows);
  }

  function setQty(key, qty) {
    const rows = load();
    const r = rows.find((x) => x.key === key);
    if (!r) return;
    r.qty = Math.max(1, Math.min(qty, MAX_QTY));
    save(rows);
  }

  function remove(key) {
    save(load().filter((r) => r.key !== key));
  }

  function clear() {
    save([]);
  }

  function count() {
    return load().reduce((s, r) => s + r.qty, 0);
  }

  function subtotal() {
    return items().reduce((s, it) => s + it.price * it.qty, 0);
  }

  function deliveryFee() {
    if (STORE_CONFIG.freeDeliveryOver > 0 && subtotal() >= STORE_CONFIG.freeDeliveryOver) return 0;
    return STORE_CONFIG.deliveryFee;
  }

  function total() {
    return subtotal() + deliveryFee();
  }

  return { items, add, setQty, remove, clear, count, subtotal, deliveryFee, total };
})();

/* ==========================================================================
   CART PAGE (cart.html)
   ========================================================================== */

function renderCartPage() {
  const grid = U.$("#cart-items");
  if (!grid) return;

  const items = Cart.items();
  const empty = U.$("#cart-empty");
  const layout = U.$("#cart-layout");
  const countLine = U.$("#cart-count-line");

  if (!items.length) {
    layout.hidden = true;
    empty.hidden = false;
    if (countLine) countLine.textContent = "";
    return;
  }

  layout.hidden = false;
  empty.hidden = true;
  if (countLine)
    countLine.textContent = `${Cart.count()} item${Cart.count() > 1 ? "s" : ""} in your cart`;

  grid.innerHTML = items
    .map(
      (it) => `
    <div class="cart-row" data-key="${it.key}">
      <a class="cr-media" href="product.html?id=${it.id}">
        <img src="${it.image}" alt="${U.esc(it.name)}" loading="lazy" ${U.imgErr}>
      </a>
      <div class="cr-info">
        <h3><a href="product.html?id=${it.id}">${U.esc(it.name)}</a></h3>
        <p class="cr-meta">Size EU ${it.size} · ${U.formatPrice(it.price)} each</p>
        <button type="button" class="cr-remove" data-remove>${U.icon("trash", "ico ico-sm")} Remove</button>
      </div>
      <div class="cr-controls">
        <div class="qty">
          <button type="button" class="qty-btn" data-dec aria-label="Decrease quantity">${U.icon("minus", "ico ico-sm")}</button>
          <span class="qty-val" aria-live="polite">${it.qty}</span>
          <button type="button" class="qty-btn" data-inc aria-label="Increase quantity">${U.icon("plus", "ico ico-sm")}</button>
        </div>
        <div class="cr-total">${U.formatPrice(it.price * it.qty)}</div>
      </div>
    </div>`
    )
    .join("");

  /* Totals — always from Cart, never recomputed by hand */
  const fee = Cart.deliveryFee();
  U.$("#sum-sub").textContent = U.formatPrice(Cart.subtotal());
  U.$("#sum-del").innerHTML = fee === 0 ? `<span class="sum-free">FREE</span>` : U.formatPrice(fee);
  U.$("#sum-note").textContent =
    fee === 0
      ? "You've unlocked free delivery on this order. 🎉"
      : `${STORE_CONFIG.deliveryInfo}. Pay on delivery or via WhatsApp.`;
  U.$("#sum-total").textContent = U.formatPrice(Cart.total());

  /* Row actions */
  U.$$(".cart-row", grid).forEach((row) => {
    const key = row.dataset.key;
    const current = () => Number(U.$(".qty-val", row).textContent);
    U.$("[data-inc]", row).addEventListener("click", () => {
      Cart.setQty(key, current() + 1);
      renderCartPage();
      U.updateCartBadge();
    });
    U.$("[data-dec]", row).addEventListener("click", () => {
      if (current() <= 1) {
        Cart.remove(key);
        U.toast("Item removed from cart", "info");
      } else {
        Cart.setQty(key, current() - 1);
      }
      renderCartPage();
      U.updateCartBadge();
    });
    U.$("[data-remove]", row).addEventListener("click", () => {
      Cart.remove(key);
      U.toast("Removed from your cart", "info");
      renderCartPage();
      U.updateCartBadge();
    });
  });
}

document.addEventListener("DOMContentLoaded", renderCartPage);
