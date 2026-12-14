/**
 * PHANTOM GARAGE — Main Website Script
 * Handles slide-out menu, Homepage, Shop filters, Categories, Product Details, Cart, and Contact.
 */

(function () {
  'use strict';

  const DATA = window.PHANTOM_DATA;
  const CART = window.PHANTOM_CART;

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     1. SLIDE-OUT SIDEBAR MENU & ADD TO CART BUTTONS
     ======================================================================== */
  function initNavigation() {
    const openBtn = document.getElementById('menu-open-btn');
    const closeBtn = document.getElementById('drawer-close-btn');
    const drawer = document.getElementById('sidebar-drawer');
    const backdrop = document.getElementById('sidebar-backdrop');

    if (openBtn && drawer && backdrop) {
      const openDrawer = () => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      };

      const closeDrawer = () => {
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      };

      openBtn.addEventListener('click', openDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      backdrop.addEventListener('click', closeDrawer);

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          closeDrawer();
        }
      });
    }

    // Add to Cart click handler for product cards on any page
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-to-cart]');
      if (!btn) return;

      e.preventDefault();
      const productId = btn.getAttribute('data-add-to-cart');
      const qty = Number(btn.getAttribute('data-qty') || 1);

      if (CART.addItem(productId, qty)) {
        const originalText = btn.getAttribute('data-label') || btn.textContent;
        btn.setAttribute('data-label', originalText);
        btn.textContent = 'Added ✓';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 900);
      }
    });
  }

  /* ========================================================================
     2. REUSABLE PRODUCT CARD HTML
     ======================================================================== */
  function renderProductCard(product) {
    const isLow = product.stockCount <= 6;
    const bikeChips = product.compatibleModels.map((item) => {
      const found = DATA.MOTORCYCLES.find((m) => m.name === item.model);
      return found ? found.shortName : item.model;
    });

    return `
      <article class="product-card" data-product-id="${escapeHTML(product.id)}">
        <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card__media">
          <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            class="product-card__img"
            loading="lazy"
          />
          <span class="product-card__tag">${escapeHTML(product.categoryName)}</span>
        </a>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span>${escapeHTML(product.id)}</span>
            <span class="stock-dot ${isLow ? 'stock-dot--low' : ''}">
              ${escapeHTML(product.stockStatus)}
            </span>
          </div>
          <h3 class="product-card__title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
          </h3>
          <div class="product-card__models" title="Verify model year, engine variant & part number before ordering">
            ${bikeChips
              .slice(0, 3)
              .map((name) => `<span class="model-pill">${escapeHTML(name)}</span>`)
              .join('')}
            ${
              bikeChips.length > 3
                ? `<span class="model-pill">+${bikeChips.length - 3} more</span>`
                : ''
            }
          </div>
          <div class="product-card__price">${DATA.formatRM(product.price)}</div>
          <div class="product-card__actions">
            <button type="button" class="btn btn--primary btn--sm" data-add-to-cart="${escapeHTML(product.id)}">
              Add to Cart
            </button>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn--outline btn--sm">
              Details
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     3. HOMEPAGE
     ======================================================================== */
  function initHomePage() {
    const bikesGrid = document.getElementById('home-bikes-grid');
    if (bikesGrid) {
      bikesGrid.innerHTML = DATA.MOTORCYCLES.map((bike) => {
        const count = DATA.getProductsByMotorcycle(bike.name).length;
        return `
          <a href="shop.html?bike=${encodeURIComponent(bike.name)}" class="bike-card">
            <div>
              <div class="bike-card__make">${escapeHTML(bike.make)}</div>
              <h3 class="bike-card__name">${escapeHTML(bike.name)}</h3>
              <div class="bike-card__count">${count} Compatible Demo Parts</div>
            </div>
            <span class="bike-card__arrow" aria-hidden="true">&rarr;</span>
          </a>
        `;
      }).join('');
    }

    const featuredGrid = document.getElementById('featured-products-grid');
    if (featuredGrid) {
      const featured = DATA.PRODUCTS.filter((p) => p.featured).slice(0, 4);
      featuredGrid.innerHTML = featured.map(renderProductCard).join('');
    }

    const catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = DATA.CATEGORIES.map((cat) => {
        const count = DATA.getProductsByCategory(cat.slug).length;
        return `
          <a href="categories.html?category=${encodeURIComponent(cat.slug)}" class="category-card">
            <img src="${escapeHTML(cat.image)}" alt="${escapeHTML(cat.name)}" class="category-card__img" loading="lazy" />
            <div class="category-card__body">
              <h3 class="category-card__title">${escapeHTML(cat.name)}</h3>
              <div class="category-card__count">${count} ${count === 1 ? 'Product' : 'Products'} &rarr;</div>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  /* ========================================================================
     4. SHOP PAGE (SEARCH, MOTORCYCLE FILTER, CATEGORY PILLS, SORT)
     ======================================================================== */
  function initShopPage() {
    const grid = document.getElementById('shop-products-grid');
    if (!grid) return;

    const searchInput = document.getElementById('shop-search');
    const bikeSelect = document.getElementById('shop-bike-filter');
    const sortSelect = document.getElementById('shop-sort');
    const pillsContainer = document.getElementById('category-filter-pills');
    const countLabel = document.getElementById('shop-results-count');
    const resetBtn = document.getElementById('reset-filters-btn');

    // Fill Motorcycle dropdown
    if (bikeSelect) {
      bikeSelect.innerHTML =
        '<option value="all">All Motorcycles (6 Models)</option>' +
        DATA.MOTORCYCLES.map(
          (b) => `<option value="${escapeHTML(b.name)}">${escapeHTML(b.name)}</option>`
        ).join('');
    }

    // Read initial filters from URL query string
    const params = new URLSearchParams(window.location.search);
    const state = {
      q: params.get('q') || '',
      category: params.get('category') || 'all',
      bike: params.get('bike') || 'all',
      sort: params.get('sort') || 'featured'
    };

    if (state.category !== 'all' && !DATA.getCategoryBySlug(state.category)) {
      state.category = 'all';
    }
    if (state.bike !== 'all') {
      const exactBike = DATA.MOTORCYCLES.find(
        (b) => b.name.toLowerCase() === state.bike.toLowerCase()
      );
      state.bike = exactBike ? exactBike.name : 'all';
    }

    if (searchInput) searchInput.value = state.q;
    if (bikeSelect) bikeSelect.value = state.bike;
    if (sortSelect) sortSelect.value = state.sort;

    function syncURL() {
      const url = new URL(window.location.href);
      ['q', 'category', 'bike', 'sort'].forEach((k) => url.searchParams.delete(k));
      if (state.q.trim()) url.searchParams.set('q', state.q.trim());
      if (state.category !== 'all') url.searchParams.set('category', state.category);
      if (state.bike !== 'all') url.searchParams.set('bike', state.bike);
      if (state.sort !== 'featured') url.searchParams.set('sort', state.sort);
      window.history.replaceState({}, '', url.toString());
    }

    function renderCategoryPills() {
      if (!pillsContainer) return;
      const allPill = `
        <button type="button" class="pill-btn ${state.category === 'all' ? 'is-active' : ''}" data-cat="all">
          All Parts (${DATA.PRODUCTS.length})
        </button>
      `;
      const catPills = DATA.CATEGORIES.map((cat) => {
        const count = DATA.getProductsByCategory(cat.slug).length;
        return `
          <button type="button" class="pill-btn ${state.category === cat.slug ? 'is-active' : ''}" data-cat="${escapeHTML(cat.slug)}">
            ${escapeHTML(cat.name)} (${count})
          </button>
        `;
      }).join('');

      pillsContainer.innerHTML = allPill + catPills;
    }

    function renderShop() {
      let list = DATA.PRODUCTS.slice();

      if (state.category !== 'all') {
        list = list.filter((p) => p.category === state.category);
      }

      if (state.bike !== 'all') {
        list = list.filter((p) =>
          p.compatibleModels.some((m) => m.model === state.bike)
        );
      }

      if (state.q.trim()) {
        const term = state.q.trim().toLowerCase();
        list = list.filter((p) => {
          const text = [
            p.id,
            p.name,
            p.categoryName,
            p.shortDesc,
            ...p.compatibleModels.map((m) => m.model)
          ]
            .join(' ')
            .toLowerCase();
          return text.includes(term);
        });
      }

      if (state.sort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'name-asc') {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else {
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} of ${DATA.PRODUCTS.length} demo parts`;
      }

      renderCategoryPills();
      syncURL();

      if (list.length === 0) {
        grid.className = '';
        grid.innerHTML = `
          <div class="empty-state">
            <h2>No Matching Parts Found</h2>
            <p>Try clearing your search or choosing another motorcycle model.</p>
            <button type="button" class="btn btn--primary" id="empty-reset-btn">Reset Filters</button>
          </div>
        `;
        const emptyReset = document.getElementById('empty-reset-btn');
        if (emptyReset) emptyReset.addEventListener('click', resetAll);
        return;
      }

      grid.className = 'product-grid product-grid--3';
      grid.innerHTML = list.map(renderProductCard).join('');
    }

    function resetAll() {
      state.q = '';
      state.category = 'all';
      state.bike = 'all';
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (bikeSelect) bikeSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      renderShop();
    }

    if (pillsContainer) {
      pillsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        state.category = btn.getAttribute('data-cat');
        renderShop();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.q = e.target.value;
        renderShop();
      });
    }

    if (bikeSelect) {
      bikeSelect.addEventListener('change', (e) => {
        state.bike = e.target.value;
        renderShop();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderShop();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetAll);
    }

    renderShop();
  }

  /* ========================================================================
     5. CATEGORIES PAGE
     ======================================================================== */
  function initCategoriesPage() {
    const tabsEl = document.getElementById('category-tabs');
    const contentEl = document.getElementById('category-browser-content');
    const bikeSelect = document.getElementById('category-bike-filter');
    if (!tabsEl || !contentEl) return;

    const params = new URLSearchParams(window.location.search);
    let activeSlug = params.get('category') || 'all';
    if (activeSlug !== 'all' && !DATA.getCategoryBySlug(activeSlug)) {
      activeSlug = 'all';
    }
    let selectedBike = 'all';

    if (bikeSelect) {
      bikeSelect.innerHTML =
        '<option value="all">All Motorcycles (6 Models)</option>' +
        DATA.MOTORCYCLES.map(
          (b) => `<option value="${escapeHTML(b.name)}">${escapeHTML(b.name)}</option>`
        ).join('');

      bikeSelect.addEventListener('change', (e) => {
        selectedBike = e.target.value;
        renderPage();
      });
    }

    function renderPage() {
      const allBtn = `
        <button type="button" class="pill-btn ${activeSlug === 'all' ? 'is-active' : ''}" data-cat-tab="all">
          All Categories (${DATA.PRODUCTS.length})
        </button>
      `;
      const catBtns = DATA.CATEGORIES.map((cat) => {
        const count = DATA.getProductsByCategory(cat.slug).length;
        return `
          <button type="button" class="pill-btn ${activeSlug === cat.slug ? 'is-active' : ''}" data-cat-tab="${escapeHTML(cat.slug)}">
            ${escapeHTML(cat.name)} (${count})
          </button>
        `;
      }).join('');
      tabsEl.innerHTML = allBtn + catBtns;

      const url = new URL(window.location.href);
      if (activeSlug === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', activeSlug);
      window.history.replaceState({}, '', url.toString());

      const listToShow =
        activeSlug === 'all'
          ? DATA.CATEGORIES
          : DATA.CATEGORIES.filter((c) => c.slug === activeSlug);

      contentEl.innerHTML = listToShow
        .map((cat) => {
          let items = DATA.getProductsByCategory(cat.slug);
          if (selectedBike !== 'all') {
            items = items.filter((p) =>
              p.compatibleModels.some((m) => m.model === selectedBike)
            );
          }

          return `
            <section style="margin-bottom: 48px;">
              <div class="section-head">
                <div>
                  <h2 class="section-title">${escapeHTML(cat.name)}</h2>
                  <p class="section-subtitle">${escapeHTML(cat.shortDesc)}</p>
                </div>
                <a href="shop.html?category=${encodeURIComponent(cat.slug)}" class="btn btn--outline btn--sm">
                  View in Shop &rarr;
                </a>
              </div>
              ${
                items.length > 0
                  ? `<div class="product-grid product-grid--3">${items.map(renderProductCard).join('')}</div>`
                  : `<div class="notice-box">No demo <strong>${escapeHTML(cat.name)}</strong> parts listed for <strong>${escapeHTML(selectedBike)}</strong>. Choose another model above to see all parts.</div>`
              }
            </section>
          `;
        })
        .join('');
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat-tab]');
      if (!btn) return;
      activeSlug = btn.getAttribute('data-cat-tab');
      renderPage();
    });

    renderPage();
  }

  /* ========================================================================
     6. PRODUCT DETAILS PAGE
     ======================================================================== */
  function initProductDetailPage() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || DATA.PRODUCTS[0].id;
    const product = DATA.getProductById(id);

    const crumbCat = document.getElementById('breadcrumb-category');
    const crumbName = document.getElementById('breadcrumb-product');

    if (!product) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>Product Not Found</h2>
          <p>The product ID (${escapeHTML(id)}) could not be found in our demo catalogue.</p>
          <a href="shop.html" class="btn btn--primary">Back to Shop</a>
        </div>
      `;
      return;
    }

    document.title = `${product.name} — PHANTOM GARAGE`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${product.name} (RM${product.price.toFixed(2)}) — ${product.shortDesc} Compatible with ${product.compatibleModels.join(', ')}.`
      );
    }

    if (crumbCat) {
      crumbCat.textContent = product.categoryName;
      crumbCat.href = `categories.html?category=${encodeURIComponent(product.category)}`;
    }
    if (crumbName) {
      crumbName.textContent = product.name;
    }

    const isLow = product.stockCount <= 6;

    container.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-image-box">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" />
          <div class="pdp-image-box__bar">
            <span>Product ID: ${escapeHTML(product.id)}</span>
            <span>Demo Catalogue Image</span>
          </div>
        </div>

        <div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <a href="categories.html?category=${encodeURIComponent(product.category)}" class="pill-btn is-active" style="font-size:0.75rem;padding:4px 12px;">
              ${escapeHTML(product.categoryName)}
            </a>
            <span class="stock-dot ${isLow ? 'stock-dot--low' : ''}" style="font-size:0.85rem;">
              ${escapeHTML(product.stockStatus)} (${product.stockCount} available)
            </span>
          </div>

          <h1 class="pdp-title">${escapeHTML(product.name)}</h1>
          <div class="pdp-price">${DATA.formatRM(product.price, true)}</div>
          <p class="pdp-desc">${escapeHTML(product.description)}</p>

          <div class="pdp-buy-row">
            <div class="qty-box" aria-label="Quantity selector">
              <button type="button" class="qty-box__btn" id="pdp-qty-dec" aria-label="Decrease quantity">&minus;</button>
              <input
                type="number"
                id="pdp-qty-input"
                class="qty-box__input"
                value="1"
                min="1"
                max="${product.stockCount}"
                aria-label="Quantity"
              />
              <button type="button" class="qty-box__btn" id="pdp-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn--primary btn--lg" id="pdp-add-btn" style="flex:1;">
              Add to Cart &mdash; ${DATA.formatRM(product.price)}
            </button>
          </div>

          <div class="notice-box">
            <div>
              <strong>Fitment Disclaimer:</strong> ${escapeHTML(DATA.FITMENT_DISCLAIMER)}
            </div>
          </div>
        </div>
      </div>

      <div class="pdp-panels">
        <div class="info-panel">
          <h2 class="info-panel__title">Specifications</h2>
          <table class="spec-table">
            <tbody>
              ${product.specs
                .map(
                  (s) => `
                <tr>
                  <th scope="row">${escapeHTML(s.label)}</th>
                  <td>${escapeHTML(s.value)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="info-panel">
          <h2 class="info-panel__title">Compatible Motorcycles</h2>
          ${product.compatibleModels
            .map(
              (m) => `
            <div class="fitment-item">
              <div class="fitment-item__head">
                <span class="fitment-item__model">${escapeHTML(m.model)}</span>
                <a href="shop.html?bike=${encodeURIComponent(m.model)}" class="text-accent" style="font-size:0.8rem;">
                  Filter parts &rarr;
                </a>
              </div>
              <p class="fitment-item__note">${escapeHTML(m.note)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    const qtyInput = document.getElementById('pdp-qty-input');
    const decBtn = document.getElementById('pdp-qty-dec');
    const incBtn = document.getElementById('pdp-qty-inc');
    const addBtn = document.getElementById('pdp-add-btn');

    const setQty = (val) => {
      const clamped = Math.max(1, Math.min(product.stockCount, Math.floor(Number(val) || 1)));
      qtyInput.value = clamped;
      addBtn.textContent = `Add to Cart — ${DATA.formatRM(product.price * clamped)}`;
    };

    decBtn.addEventListener('click', () => setQty(Number(qtyInput.value) - 1));
    incBtn.addEventListener('click', () => setQty(Number(qtyInput.value) + 1));
    qtyInput.addEventListener('change', () => setQty(qtyInput.value));

    addBtn.addEventListener('click', () => {
      const qty = Math.max(1, Math.min(product.stockCount, Math.floor(Number(qtyInput.value) || 1)));
      CART.addItem(product.id, qty);
      addBtn.textContent = `Added ${qty}x ✓`;
      addBtn.disabled = true;
      setTimeout(() => {
        addBtn.disabled = false;
        setQty(qty);
      }, 950);
    });

    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      relatedGrid.innerHTML = DATA.getRelatedProducts(product, 4).map(renderProductCard).join('');
    }
  }

  /* ========================================================================
     7. SHOPPING CART PAGE
     ======================================================================== */
  function initCartPage() {
    const root = document.getElementById('cart-page-content');
    if (!root) return;

    function renderCart() {
      const items = CART.getDetailedItems();
      const subtotal = CART.getSubtotal();
      const shipping = CART.calculateShipping(subtotal, 'Selangor');
      const total = subtotal + shipping;

      if (items.length === 0) {
        root.innerHTML = `
          <div class="empty-state">
            <h2>Your Cart Is Empty</h2>
            <p>Browse our performance motorcycle parts and add items to your cart to begin.</p>
            <a href="shop.html" class="btn btn--primary btn--lg">Browse Shop</a>
          </div>
        `;
        return;
      }

      const remaining = Math.max(0, CART.FREE_SHIPPING_THRESHOLD - subtotal);

      root.innerHTML = `
        <div class="two-col-layout">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <span class="text-muted" style="font-size:0.9rem;">${CART.getItemCount()} item(s) in cart</span>
              <button type="button" class="remove-link" id="clear-cart-btn">Clear Cart</button>
            </div>

            <div class="cart-list">
              ${items
                .map(
                  (item) => `
                <article class="cart-row">
                  <a href="product.html?id=${encodeURIComponent(item.id)}">
                    <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" class="cart-row__img" />
                  </a>
                  <div>
                    <h3 class="cart-row__name">
                      <a href="product.html?id=${encodeURIComponent(item.id)}">${escapeHTML(item.name)}</a>
                    </h3>
                    <div class="cart-row__meta">${escapeHTML(item.id)} &bull; ${DATA.formatRM(item.price, true)} each</div>
                    <button type="button" class="remove-link" data-cart-remove="${escapeHTML(item.id)}">Remove</button>
                  </div>
                  <div class="qty-box">
                    <button type="button" class="qty-box__btn" data-cart-dec="${escapeHTML(item.id)}" aria-label="Decrease quantity">&minus;</button>
                    <input
                      type="number"
                      class="qty-box__input"
                      value="${item.qty}"
                      min="1"
                      max="${item.stockCount}"
                      data-cart-qty="${escapeHTML(item.id)}"
                      aria-label="Quantity"
                    />
                    <button type="button" class="qty-box__btn" data-cart-inc="${escapeHTML(item.id)}" aria-label="Increase quantity">+</button>
                  </div>
                  <div class="cart-row__total">${DATA.formatRM(item.lineTotal, true)}</div>
                </article>
              `
                )
                .join('')}
            </div>

            <div class="notice-box" style="margin-top:20px;">
              <div>
                <strong>Reminder:</strong> Please verify your motorcycle model year, engine type (Carb/FI), and part number before placing an order.
              </div>
            </div>
          </div>

          <aside class="card-box">
            <h2 class="card-box__title">Order Summary</h2>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>${DATA.formatRM(subtotal, true)}</span>
            </div>
            <div class="summary-row">
              <span>Peninsular Shipping</span>
              <span>${shipping === 0 ? 'FREE' : DATA.formatRM(shipping, true)}</span>
            </div>
            <p class="text-muted" style="font-size:0.8rem;margin:10px 0;">
              ${
                remaining > 0
                  ? `Add ${DATA.formatRM(remaining, true)} more for Free Peninsular Shipping (East MY flat RM${CART.EAST_MY_SHIPPING}).`
                  : 'You qualified for Free Peninsular Malaysia Shipping!'
              }
            </p>
            <div class="summary-row summary-row--total">
              <span>Total</span>
              <span>${DATA.formatRM(total, true)}</span>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;margin-top:18px;">
              <a href="checkout.html" class="btn btn--primary btn--full btn--lg">Proceed to Checkout</a>
              <a href="shop.html" class="btn btn--outline btn--full">Continue Shopping</a>
            </div>
          </aside>
        </div>
      `;

      root.querySelectorAll('[data-cart-dec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cart-dec');
          const found = items.find((i) => i.id === id);
          if (found) CART.updateQuantity(id, found.qty - 1);
        });
      });

      root.querySelectorAll('[data-cart-inc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cart-inc');
          const found = items.find((i) => i.id === id);
          if (found) CART.updateQuantity(id, found.qty + 1);
        });
      });

      root.querySelectorAll('[data-cart-qty]').forEach((input) => {
        input.addEventListener('change', () => {
          CART.updateQuantity(input.getAttribute('data-cart-qty'), Number(input.value));
        });
      });

      root.querySelectorAll('[data-cart-remove]').forEach((btn) => {
        btn.addEventListener('click', () => {
          CART.removeItem(btn.getAttribute('data-cart-remove'));
        });
      });

      const clearBtn = document.getElementById('clear-cart-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          CART.clearCart();
          CART.showToast('Cart cleared.', false);
        });
      }
    }

    renderCart();
    window.addEventListener('phantom:cart-updated', renderCart);
  }

  /* ========================================================================
     8. CONTACT FORM VALIDATION
     ======================================================================== */
  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('contact-feedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const checks = [
        { id: 'contact-name', test: (v) => v.trim().length >= 2, msg: 'Please enter your name.' },
        {
          id: 'contact-email',
          test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
          msg: 'Please enter a valid email address.'
        },
        { id: 'contact-topic', test: (v) => v.trim().length > 0, msg: 'Please choose a topic.' },
        {
          id: 'contact-message',
          test: (v) => v.trim().length >= 10,
          msg: 'Please write at least 10 characters.'
        }
      ];

      checks.forEach(({ id, test, msg }) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-error`);
        if (!input) return;
        const ok = test(input.value);
        input.classList.toggle('is-invalid', !ok);
        if (err) err.textContent = ok ? '' : msg;
        if (!ok) valid = false;
      });

      if (!valid) return;

      const ref = `PG-MSG-${Math.floor(1000 + Math.random() * 9000)}`;
      const name = document.getElementById('contact-name').value.trim();

      if (feedback) {
        feedback.innerHTML = `
          <div class="alert-success">
            <strong>Message Sent (Demo Ref: ${ref})</strong><br />
            Thank you, ${escapeHTML(name)}. This is a demo form submission — no external email was sent.
          </div>
        `;
      }

      form.reset();
    });
  }

  /* ========================================================================
     START APP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHomePage();
    initShopPage();
    initCategoriesPage();
    initProductDetailPage();
    initCartPage();
    initContactPage();
  });
})();
