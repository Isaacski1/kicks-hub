/* ==========================================================================
   KICKSHUB — HOMEPAGE
   Renders featured products + category cards from the shared data layer.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* Featured products (featured: true in js/products.js) */
  const featuredGrid = U.$("#featured-grid");
  if (featuredGrid) U.renderGrid(featuredGrid, P.featured(8));

  /* Category cards (categories from js/config.js, images from products.js) */
  const catGrid = U.$("#cat-grid");
  if (catGrid) {
    catGrid.innerHTML = STORE_CONFIG.categories
      .map((c, i) => {
        const img = CATEGORY_IMAGES[c] || PRODUCTS[0].image;
        const n = P.categoryCount(c);
        return `
        <a class="cat-card" href="shop.html?category=${encodeURIComponent(c)}" data-reveal style="--d:${i * 70}ms">
          <img src="${img}" alt="${U.esc(c)} collection — ${n} styles" loading="lazy" ${U.imgErr}>
          <span class="cat-overlay" aria-hidden="true"></span>
          <span class="cat-text">
            <span>
              <p>${n} style${n === 1 ? "" : "s"}</p>
              <h3>${U.esc(c)}</h3>
            </span>
            <span class="cat-arrow">${U.icon("arrow", "ico ico-sm")}</span>
          </span>
        </a>`;
      })
      .join("");
    U.reveal();
  }
});
