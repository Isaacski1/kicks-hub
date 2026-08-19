/* ==========================================================================
   KICKSHUB — SHOP PAGE
   Live search (no reload), category chips, price filter, sorting.
   All filtering runs through P.filter() in products.js — single source.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = U.$("#product-grid");
  if (!grid) return;

  const emptyBox = U.$("#shop-empty");
  const emptyMsg = U.$("#shop-empty-msg");
  const countEl = U.$("#grid-count");
  const search = U.$("#shopSearch");
  const priceSel = U.$("#priceFilter");
  const sortSel = U.$("#sortSelect");
  const chipsEl = U.$("#chips");

  const RANGES = {
    all: [0, Infinity],
    u500: [0, 499],
    r500: [500, 999],
    r1000: [1000, 1499],
    o1500: [1500, Infinity]
  };

  const cats = ["All", ...STORE_CONFIG.categories];
  const state = {
    q: U.qsParam("q") || "",
    category: cats.includes(U.qsParam("category")) ? U.qsParam("category") : "All",
    price: RANGES[U.qsParam("price")] ? U.qsParam("price") : "all",
    sort: ["featured", "price-asc", "price-desc", "newest"].includes(U.qsParam("sort"))
      ? U.qsParam("sort")
      : "featured"
  };

  if (state.q) search.value = state.q;

  /* Category chips (driven by config.js) */
  chipsEl.innerHTML = cats
    .map((c) => `<button type="button" class="chip" data-cat="${U.esc(c)}" aria-pressed="false">${U.esc(c)}</button>`)
    .join("");

  function syncControls() {
    U.$$(".chip", chipsEl).forEach((ch) => {
      const on = ch.dataset.cat === state.category;
      ch.classList.toggle("active", on);
      ch.setAttribute("aria-pressed", String(on));
    });
    priceSel.value = state.price;
    sortSel.value = state.sort;
  }

  function updateUrl() {
    const sp = new URLSearchParams();
    if (state.q) sp.set("q", state.q);
    if (state.category !== "All") sp.set("category", state.category);
    try {
      history.replaceState(null, "", sp.toString() ? `?${sp.toString()}` : location.pathname);
    } catch (e) {
      /* file:// edge case — non-critical */
    }
  }

  function render() {
    const [min, max] = RANGES[state.price];
    const list = P.filter({ q: state.q, category: state.category, min, max, sort: state.sort });
    syncControls();
    updateUrl();

    if (!list.length) {
      grid.innerHTML = "";
      emptyBox.hidden = false;
      countEl.textContent = `0 of ${PRODUCTS.length} products`;
      emptyMsg.textContent = state.q
        ? `Nothing matches “${state.q}” with the current filters. Try another name or clear everything.`
        : "No products match the current filters. Try widening the price range.";
    } else {
      emptyBox.hidden = true;
      countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
      U.renderGrid(grid, list);
    }
  }

  /* Live search — no page reload */
  search.addEventListener("input", U.debounce(() => {
    state.q = search.value.trim();
    render();
  }, 200));

  chipsEl.addEventListener("click", (e) => {
    const ch = e.target.closest(".chip");
    if (!ch) return;
    state.category = ch.dataset.cat;
    render();
  });

  priceSel.addEventListener("change", () => {
    state.price = priceSel.value;
    render();
  });

  sortSel.addEventListener("change", () => {
    state.sort = sortSel.value;
    render();
  });

  U.$("#clearFilters").addEventListener("click", () => {
    state.q = "";
    state.category = "All";
    state.price = "all";
    state.sort = "featured";
    search.value = "";
    render();
  });

  render();
});
