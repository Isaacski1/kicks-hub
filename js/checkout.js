/* ==========================================================================
   KICKSHUB — CHECKOUT PAGE
   Validates customer details, renders the order summary (totals always
   from Cart) and builds the WhatsApp order message.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const wrap = U.$("#checkout-wrap");
  if (!wrap) return;

  const empty = U.$("#checkout-empty");
  const success = U.$("#order-success");

  /* ---------- Empty cart guard ---------- */
  if (!Cart.items().length) {
    wrap.hidden = true;
    empty.hidden = false;
    return;
  }

  /* ---------- Order summary (mirrors cart.html, data from Cart) ---------- */
  function renderSummary() {
    const items = Cart.items();
    U.$("#sum-items").innerHTML = items
      .map(
        (it) => `
      <div class="sum-item">
        <img src="${it.image}" alt="${U.esc(it.name)}" ${U.imgErr}>
        <div>
          <p class="si-name">${U.esc(it.name)}</p>
          <p class="si-meta">Size EU ${it.size} · Qty ${it.qty}</p>
        </div>
        <span class="si-price">${U.formatPrice(it.price * it.qty)}</span>
      </div>`
      )
      .join("");

    const fee = Cart.deliveryFee();
    U.$("#co-sub").textContent = U.formatPrice(Cart.subtotal());
    U.$("#co-del").innerHTML = fee === 0 ? `<span class="sum-free">FREE</span>` : U.formatPrice(fee);
    U.$("#co-total").textContent = U.formatPrice(Cart.total());
  }
  renderSummary();

  /* ---------- Payment method selection ---------- */
  const payOptions = U.$$(".pay-option");
  function selectPay(opt) {
    payOptions.forEach((o) => o.classList.remove("selected"));
    opt.classList.add("selected");
  }
  payOptions.forEach((opt) => {
    const input = U.$("input", opt);
    if (!input || input.disabled) return;
    opt.addEventListener("click", () => {
      input.checked = true;
      selectPay(opt);
    });
  });

  /* ---------- Validation ---------- */
  const F = (id) => U.$(id);
  const fields = {
    name: { el: F("#f-name"), test: (v) => v.trim().length >= 2, msg: "Please enter your full name." },
    phone: {
      el: F("#f-phone"),
      test: (v) => /^(\+?233\d{9}|0\d{9})$/.test(v.replace(/[\s\-().]/g, "")),
      msg: "Enter a valid Ghana number, e.g. 024 123 4567."
    },
    email: {
      el: F("#f-email"),
      test: (v) => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      msg: "That email doesn't look right — or leave it blank."
    },
    address: { el: F("#f-address"), test: (v) => v.trim().length >= 6, msg: "Please enter a full delivery address." },
    city: { el: F("#f-city"), test: (v) => v.trim().length >= 2, msg: "Please enter your city or area." }
  };

  Object.values(fields).forEach((f) => {
    f.el.addEventListener("input", () => f.el.closest(".field").classList.remove("invalid"));
  });

  /* ---------- Submit → build WhatsApp message ---------- */
  F("#checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let firstBad = null;
    Object.values(fields).forEach((f) => {
      const ok = f.test(f.el.value);
      const fieldEl = f.el.closest(".field");
      fieldEl.classList.toggle("invalid", !ok);
      U.$(".field-error", fieldEl).textContent = f.msg;
      if (!ok && !firstBad) firstBad = f.el;
    });

    if (firstBad) {
      const fieldEl = firstBad.closest(".field");
      fieldEl.classList.remove("shake");
      void fieldEl.offsetWidth;
      fieldEl.classList.add("shake");
      firstBad.focus();
      U.toast("Please fix the highlighted fields", "error");
      return;
    }

    const data = {
      name: fields.name.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      email: fields.email.el.value.trim(),
      address: fields.address.el.value.trim(),
      city: fields.city.el.value.trim()
    };
    const paymentInput = U.$('input[name="pay"]:checked');
    const payment = paymentInput ? paymentInput.value : "Cash on Delivery";

    /* ----- Build the message (format mirrors the spec exactly) ----- */
    const items = Cart.items();
    const lines = [];
    lines.push(`Hello ${STORE_CONFIG.name},`, "");
    lines.push("I would like to place an order.", "");
    lines.push("Order:");
    items.forEach((it, i) => {
      lines.push(`${i + 1}. ${it.name}`);
      lines.push(`Size: ${it.size}`);
      lines.push(`Quantity: ${it.qty}`);
      lines.push(`Price: ${U.formatPrice(it.price * it.qty, true)}`);
      lines.push("");
    });
    const fee = Cart.deliveryFee();
    lines.push(`Subtotal: ${U.formatPrice(Cart.subtotal(), true)}`);
    lines.push(`Delivery: ${fee === 0 ? "FREE" : U.formatPrice(fee, true)}`);
    lines.push(`Total: ${U.formatPrice(Cart.total(), true)}`);
    lines.push("");
    lines.push("Customer:");
    lines.push(`Name: ${data.name}`);
    lines.push(`Phone: ${data.phone}`);
    if (data.email) lines.push(`Email: ${data.email}`);
    lines.push(`Location: ${data.city}`);
    lines.push(`Address: ${data.address}`);
    lines.push(`Payment: ${payment}`);

    /* Open WhatsApp (number comes from config.js only) */
    window.open(U.wa(lines.join("\n")), "_blank", "noopener");

    /* Success state + clear the cart */
    U.$("#successTotal").textContent = U.formatPrice(Cart.total());
    U.$("#successCount").textContent = `${Cart.count()} item${Cart.count() > 1 ? "s" : ""}`;
    U.$("#successRef").textContent = `Order reference: KH-${Math.floor(1000 + Math.random() * 9000)} · ${new Date().toLocaleDateString("en-GH")}`;
    wrap.hidden = true;
    success.hidden = false;
    Cart.clear();
    U.updateCartBadge();
    window.scrollTo({ top: 0, behavior: "smooth" });
    U.toast("Order sent to WhatsApp — just tap Send!", "success");
  });
});
