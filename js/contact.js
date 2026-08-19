/* ==========================================================================
   KICKSHUB — CONTACT PAGE
   Fills every contact detail from js/config.js and turns the message form
   into a pre-filled WhatsApp chat. No backend required.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = U.$("#contactForm");
  if (!form) return;

  const phone = STORE_CONFIG.phoneDisplay || `+${STORE_CONFIG.whatsappNumber}`;

  /* ---------- Fill details from config ---------- */
  const setText = (sel, text) => {
    const el = U.$(sel);
    if (el) el.textContent = text;
  };

  setText("#waNumber", phone);
  setText("#callNumber", phone);
  setText("#mailAddress", STORE_CONFIG.email);
  setText("#sideAddress", STORE_CONFIG.address);
  setText("#sideHours", STORE_CONFIG.hours);
  setText("#sideCities", `Serving ${STORE_CONFIG.citiesServed}`);
  setText("#sideDelivery", STORE_CONFIG.deliveryInfo + ".");
  setText(
    "#sideFee",
    `Flat delivery fee of ${U.formatPrice(STORE_CONFIG.deliveryFee)} per order, paid on delivery.`
  );
  setText(
    "#faqDelivery",
    `${STORE_CONFIG.deliveryInfo}. We confirm your order on WhatsApp first, then dispatch — you'll know exactly when to expect your rider.`
  );

  /* Call + email links (WhatsApp card is handled by the data-wa binder) */
  const callCard = U.$("#callCard");
  if (callCard) callCard.href = `tel:+${STORE_CONFIG.whatsappNumber}`;

  const mailCard = U.$("#mailCard");
  if (mailCard) {
    mailCard.href = `mailto:${STORE_CONFIG.email}?subject=${encodeURIComponent(
      `Enquiry for ${STORE_CONFIG.name}`
    )}`;
  }

  /* ---------- Validation ---------- */
  const fields = {
    name: { el: U.$("#c-name"), test: (v) => v.trim().length >= 2, msg: "Please enter your name." },
    phone: {
      el: U.$("#c-phone"),
      test: (v) => /^(\+?233\d{9}|0\d{9})$/.test(v.replace(/[\s\-().]/g, "")),
      msg: "Enter a valid Ghana number, e.g. 024 123 4567."
    },
    message: {
      el: U.$("#c-message"),
      test: (v) => v.trim().length >= 10,
      msg: "Please tell us a little more (at least 10 characters)."
    }
  };

  Object.values(fields).forEach((f) =>
    f.el.addEventListener("input", () => f.el.closest(".field").classList.remove("invalid"))
  );

  /* ---------- Submit → open WhatsApp ---------- */
  form.addEventListener("submit", (e) => {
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

    const topic = U.$("#c-topic").value;
    const msg = [
      `Hello ${STORE_CONFIG.name},`,
      "",
      `Subject: ${topic}`,
      "",
      fields.message.el.value.trim(),
      "",
      "From:",
      `Name: ${fields.name.el.value.trim()}`,
      `Phone: ${fields.phone.el.value.trim()}`
    ].join("\n");

    window.open(U.wa(msg), "_blank", "noopener");
    U.toast("Opening WhatsApp with your message — just tap Send!", "success");
    form.reset();
  });
});
