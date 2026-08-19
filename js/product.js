/* ==========================================================================
   KICKSHUB — PRODUCT DETAILS PAGE
   Gallery + thumbnails, size selection (required), quantity, add to cart,
   buy now, info panels, related products, not-found state.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const id = U.qsParam("id");
  const p = P.byId(id);
  const pdp = U.$("#pdp");
  const crumbName = U.$("#crumb-name");

  /* ---------- Not found state ---------- */
  if (!p) {
    document.title = `Product not found | ${STORE_CONFIG.name}`;
    if (crumbName) crumbName.textContent = "Not found";
    pdp.innerHTML = `
      <div class="empty" style="grid-column:1/-1;margin-top:24px">
        <div class="empty-icon">${U.icon("box", "ico ico-lg")}</div>
        <h3>Product not found</h3>
        <p>The pair you're looking for has moved on — or the link is off by one size. The rest of the collection is still very much here.</p>
        <a class="btn btn-primary" href="shop.html">Back to the shop</a>
      </div>`;
    const panels = U.$("#pdp-panels");
    if (panels) panels.style.display = "none";
    const rel = U.$("#related-sec");
    if (rel) rel.style.display = "none";
    return;
  }

  document.title = `${p.name} | ${STORE_CONFIG.name}`;
  if (crumbName) {
    crumbName.textContent = p.name;
    crumbName.setAttribute("aria-current", "page");
  }

  const imgs = p.images && p.images.length > 1 ? p.images : [p.image];

  /* ---------- Gallery ---------- */
  U.$("#pdp-gallery").innerHTML = `
    <div class="pdp-main">
      <img id="pdpMainImg" src="${p.image}" alt="${U.esc(p.name)} — front view" ${U.imgErr}>
    </div>
    ${
      imgs.length > 1
        ? `<div class="pdp-thumbs">${imgs
            .map(
              (src, i) =>
                `<button type="button" class="pdp-thumb${i === 0 ? " active" : ""}" data-src="${src}" aria-label="View image ${i + 1}">
                 <img src="${src}" alt="" loading="lazy" ${U.imgErr}>
               </button>`
            )
            .join("")}</div>`
        : ""
    }`;

  U.$$(".pdp-thumb").forEach((t) =>
    t.addEventListener("click", () => {
      U.$$(".pdp-thumb").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      const img = U.$("#pdpMainImg");
      img.src = t.dataset.src;
    })
  );

  /* ---------- Info column ---------- */
  const old = p.oldPrice
    ? `<s>${U.formatPrice(p.oldPrice)}</s><span class="price-save">Save ${U.formatPrice(p.oldPrice - p.price)}</span>`
    : "";

  U.$("#pdp-info").innerHTML = `
    <p class="pdp-cat">${U.esc(p.category)} · ${U.esc(p.gender)} · Ref KH-${String(p.id).padStart(4, "0")}</p>
    <h1 class="pdp-name">${U.esc(p.name)}</h1>
    <div class="pdp-rate">${U.stars(p.rating)}<span>${p.rating.toFixed(1)} · ${p.reviews} verified reviews</span></div>
    <div class="pdp-price">${U.formatPrice(p.price)}${old}</div>
    <p class="pdp-desc">${U.esc(p.description)}</p>
    <div class="pdp-sizes" id="sizeBox">
      <div class="sizes-head"><span>Select size (EU)</span><span class="size-hint">True to size</span></div>
      <div class="size-list" role="group" aria-label="Available sizes">
        ${p.sizes.map((s) => `<button type="button" class="size-pill" data-size="${s}" aria-pressed="false">${s}</button>`).join("")}
      </div>
      <p class="size-error" role="alert">Please select a size first.</p>
    </div>
    <div class="pdp-actions">
      <div class="qty">
        <button type="button" class="qty-btn" id="qtyDec" aria-label="Decrease quantity">${U.icon("minus", "ico ico-sm")}</button>
        <span class="qty-val" id="qtyVal" aria-live="polite">1</span>
        <button type="button" class="qty-btn" id="qtyInc" aria-label="Increase quantity">${U.icon("plus", "ico ico-sm")}</button>
      </div>
      <button type="button" class="btn btn-primary" id="addCart">${U.icon("bag", "ico ico-sm")} Add to Cart</button>
      <button type="button" class="btn btn-outline" id="buyNow">Buy Now</button>
    </div>
    <div class="pdp-perks">
      <div class="perk">
        <span class="perk-ic">${U.icon("truck")}</span>
        <div><strong>Delivery ${U.formatPrice(STORE_CONFIG.deliveryFee)} flat</strong><span>${U.esc(STORE_CONFIG.deliveryInfo)}</span></div>
      </div>
      <div class="perk">
        <span class="perk-ic">${U.icon("shield")}</span>
        <div><strong>100% authentic guarantee</strong><span>Every pair checked before it ships.</span></div>
      </div>
      <div class="perk">
        <span class="perk-ic">${U.icon("whatsapp")}</span>
        <div><strong>Order via WhatsApp</strong><span>Pay on delivery — no card details needed.</span></div>
      </div>
    </div>`;

  /* ---------- Size selection (required) ---------- */
  const sizeBox = U.$("#sizeBox");
  const pills = U.$$(".size-pill", sizeBox);
  let selectedSize = p.sizes.length === 1 ? p.sizes[0] : null;

  function markPill(size) {
    pills.forEach((sp) => {
      const on = Number(sp.dataset.size) === size;
      sp.classList.toggle("selected", on);
      sp.setAttribute("aria-pressed", String(on));
    });
  }
  if (selectedSize != null) markPill(selectedSize);

  pills.forEach((sp) =>
    sp.addEventListener("click", () => {
      selectedSize = Number(sp.dataset.size);
      markPill(selectedSize);
      sizeBox.classList.remove("invalid");
    })
  );

  function requireSize() {
    if (selectedSize != null) return true;
    sizeBox.classList.remove("shake");
    void sizeBox.offsetWidth;
    sizeBox.classList.add("shake", "invalid");
    pills[0].focus();
    return false;
  }

  /* ---------- Quantity ---------- */
  let qty = 1;
  const qtyVal = U.$("#qtyVal");
  U.$("#qtyDec").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    qtyVal.textContent = qty;
  });
  U.$("#qtyInc").addEventListener("click", () => {
    qty = Math.min(10, qty + 1);
    qtyVal.textContent = qty;
  });

  /* ---------- Actions ---------- */
  U.$("#addCart").addEventListener("click", () => {
    if (!requireSize()) return;
    Cart.add(p, selectedSize, qty);
    U.updateCartBadge();
    U.toast(`${p.name} (EU ${selectedSize}) added to cart`, "success", {
      label: "View cart",
      href: "cart.html"
    });
  });

  U.$("#buyNow").addEventListener("click", () => {
    if (!requireSize()) return;
    Cart.add(p, selectedSize, qty);
    location.href = "checkout.html";
  });

  /* ---------- Info panels ---------- */
  U.$("#pdp-panels").innerHTML = `
    <div class="info-panel">
      <h4>Description</h4>
      <p>${U.esc(p.description)}</p>
      <p style="margin-top:10px">Ships in a protective box with spare laces and an authenticity card.</p>
    </div>
    <div class="info-panel">
      <h4>Product details</h4>
      ${p.details
        .map(([k, v]) => `<div class="detail-row"><span class="dr-k">${U.esc(k)}</span><span class="dr-v">${U.esc(v)}</span></div>`)
        .join("")}
      <div class="detail-row"><span class="dr-k">Sizes in stock</span><span class="dr-v">EU ${p.sizes.join(", ")}</span></div>
      <div class="detail-row"><span class="dr-k">Fit</span><span class="dr-v">True to size</span></div>
    </div>
    <div class="info-panel">
      <h4>Delivery &amp; payment</h4>
      <p>Flat ${U.formatPrice(STORE_CONFIG.deliveryFee)} per order. ${U.esc(STORE_CONFIG.deliveryInfo)}.</p>
      <p style="margin-top:10px">Order on WhatsApp and pay on delivery — cash or mobile money to the rider. No online payment needed.</p>
    </div>`;

  /* ---------- Related products ---------- */
  const relGrid = U.$("#related-grid");
  const relSec = U.$("#related-sec");
  const rel = P.related(p, 4);
  if (relGrid && relSec) {
    if (rel.length) {
      U.renderGrid(relGrid, rel);
    } else {
      relSec.style.display = "none";
    }
  }
});
