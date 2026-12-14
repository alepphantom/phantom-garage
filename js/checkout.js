/**
 * PHANTOM GARAGE — Checkout Form Validation & Demo Order Confirmation
 * Strictly demonstration mode: no real payments or card details are processed.
 */

(function () {
  'use strict';

  const DATA = window.PHANTOM_DATA;
  const CART = window.PHANTOM_CART;
  const ORDER_STORAGE_KEY = 'phantom_garage_orders_v1';
  const LAST_ORDER_KEY = 'phantom_garage_last_order_v1';

  const PAYMENT_LABELS = {
    qr: 'DuitNow QR / E-Wallet (Demo Simulation)',
    fpx: 'FPX Online Banking (Demo Simulation)',
    cod: 'Cash on Delivery — Klang Valley (Demo)'
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateOrderReference() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `PG-${y}${m}${d}-${rand}`;
  }

  function saveOrder(order) {
    try {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
      const existingRaw = localStorage.getItem(ORDER_STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const list = Array.isArray(existing) ? existing : [];
      list.unshift(order);
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (err) {
      console.warn('Order save error:', err);
    }
  }

  function findOrder(ref) {
    try {
      if (ref) {
        const raw = localStorage.getItem(ORDER_STORAGE_KEY);
        if (raw) {
          const list = JSON.parse(raw);
          const match = Array.isArray(list) ? list.find((o) => o.reference === ref) : null;
          if (match) return match;
        }
      }
      const lastRaw = localStorage.getItem(LAST_ORDER_KEY);
      return lastRaw ? JSON.parse(lastRaw) : null;
    } catch (err) {
      return null;
    }
  }

  /* ========================================================================
     CHECKOUT PAGE
     ======================================================================== */
  function initCheckoutPage() {
    const form = document.getElementById('checkout-form');
    const emptyGuard = document.getElementById('checkout-empty-guard');
    const layout = document.getElementById('checkout-layout');
    if (!form) return;

    const stateSelect = document.getElementById('customer-state');
    const summaryItemsEl = document.getElementById('checkout-summary-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const shippingNoteEl = document.getElementById('checkout-shipping-note');
    const totalEl = document.getElementById('checkout-total');
    const qrBox = document.getElementById('qr-preview-box');

    function syncQRVisibility() {
      if (!qrBox) return;
      const checked = form.querySelector('input[name="paymentMethod"]:checked');
      qrBox.style.display = checked && checked.value === 'qr' ? 'block' : 'none';
    }

    function renderSummary() {
      const items = CART.getDetailedItems();
      if (items.length === 0) {
        if (emptyGuard) emptyGuard.style.display = 'block';
        if (layout) layout.style.display = 'none';
        return;
      }

      if (emptyGuard) emptyGuard.style.display = 'none';
      if (layout) layout.style.display = 'grid';

      const selectedState = stateSelect ? stateSelect.value : '';
      const subtotal = CART.getSubtotal();
      const shipping = CART.calculateShipping(subtotal, selectedState);
      const total = subtotal + shipping;

      if (summaryItemsEl) {
        summaryItemsEl.innerHTML = items
          .map(
            (item) => `
          <div class="summary-mini-item">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
            <div class="summary-mini-item__info">
              <div class="summary-mini-item__name">${escapeHTML(item.name)}</div>
              <div class="summary-mini-item__qty">Qty: ${item.qty} &times; ${DATA.formatRM(item.price)}</div>
            </div>
            <strong>${DATA.formatRM(item.lineTotal, true)}</strong>
          </div>
        `
          )
          .join('');
      }

      if (subtotalEl) subtotalEl.textContent = DATA.formatRM(subtotal, true);
      if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : DATA.formatRM(shipping, true);
      if (shippingNoteEl) {
        if (CART.EAST_MY_STATES.includes(selectedState)) {
          shippingNoteEl.textContent = 'East Malaysia shipping rate (Sabah / Sarawak / Labuan).';
        } else if (shipping === 0) {
          shippingNoteEl.textContent = 'Free Peninsular Malaysia shipping applied (RM350+).';
        } else {
          shippingNoteEl.textContent = 'Standard Peninsular Malaysia shipping (RM12 flat, free over RM350).';
        }
      }
      if (totalEl) totalEl.textContent = DATA.formatRM(total, true);
    }

    if (stateSelect) {
      stateSelect.addEventListener('change', renderSummary);
    }

    form.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener('change', syncQRVisibility);
    });

    renderSummary();
    syncQRVisibility();

    const setFieldError = (fieldId, message) => {
      const input = document.getElementById(fieldId);
      const errEl = document.getElementById(`${fieldId}-error`);
      if (input) input.classList.toggle('is-invalid', Boolean(message));
      if (errEl) errEl.textContent = message || '';
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const items = CART.getDetailedItems();
      if (items.length === 0) {
        renderSummary();
        return;
      }

      const name = (document.getElementById('customer-name')?.value || '').trim();
      const email = (document.getElementById('customer-email')?.value || '').trim();
      const phone = (document.getElementById('customer-phone')?.value || '').trim();
      const address = (document.getElementById('customer-address')?.value || '').trim();
      const state = (document.getElementById('customer-state')?.value || '').trim();
      const postcode = (document.getElementById('customer-postcode')?.value || '').trim();
      const paymentRadio = form.querySelector('input[name="paymentMethod"]:checked');
      const paymentMethod = paymentRadio ? paymentRadio.value : '';

      let isValid = true;
      let firstInvalid = null;

      const check = (fieldId, condition, msg) => {
        if (!condition) {
          setFieldError(fieldId, msg);
          isValid = false;
          if (!firstInvalid) firstInvalid = document.getElementById(fieldId);
        } else {
          setFieldError(fieldId, '');
        }
      };

      check('customer-name', name.length >= 2, 'Please enter your full name.');
      check(
        'customer-email',
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        'Please enter a valid email address.'
      );
      check(
        'customer-phone',
        /^[0-9+\-\s()]{9,16}$/.test(phone),
        'Please enter a valid Malaysian phone number (e.g. 012-345 6789).'
      );
      check('customer-address', address.length >= 8, 'Please enter your full delivery address.');
      check('customer-state', state.length > 0, 'Please select your state.');
      check(
        'customer-postcode',
        /^\d{5}$/.test(postcode),
        'Malaysian postcode must be 5 digits (e.g. 40150).'
      );

      const paymentErr = document.getElementById('payment-method-error');
      if (!paymentMethod) {
        if (paymentErr) paymentErr.textContent = 'Please select a demo payment method.';
        isValid = false;
      } else if (paymentErr) {
        paymentErr.textContent = '';
      }

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subtotal = CART.getSubtotal();
      const shipping = CART.calculateShipping(subtotal, state);
      const total = subtotal + shipping;
      const reference = generateOrderReference();

      const orderRecord = {
        reference,
        createdAt: new Date().toLocaleString('en-MY', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }),
        customer: { name, email, phone, address, state, postcode },
        paymentMethod,
        paymentLabel: PAYMENT_LABELS[paymentMethod] || paymentMethod,
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          categoryName: item.categoryName,
          image: item.image,
          price: item.price,
          qty: item.qty,
          lineTotal: item.lineTotal
        })),
        subtotal,
        shipping,
        total
      };

      saveOrder(orderRecord);
      CART.clearCart();
      window.location.href = `confirmation.html?ref=${encodeURIComponent(reference)}`;
    });
  }

  /* ========================================================================
     ORDER CONFIRMATION PAGE
     ======================================================================== */
  function initConfirmationPage() {
    const container = document.getElementById('confirmation-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const order = findOrder(params.get('ref'));

    if (!order) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>No Demo Order Found</h2>
          <p>Add items to your cart and complete the demo checkout to view your confirmation receipt.</p>
          <a href="shop.html" class="btn btn--primary">Browse Shop</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="confirm-card">
        <span class="confirm-badge">&#10003; Demo Order Confirmed</span>
        <h1 style="font-size:clamp(1.8rem,4vw,2.6rem);">Thank You, ${escapeHTML(order.customer.name)}</h1>
        <p class="text-muted" style="margin-top:4px;">Recorded on ${escapeHTML(order.createdAt)}</p>

        <div class="confirm-ref-box">
          Order Reference: <strong>${escapeHTML(order.reference)}</strong>
        </div>

        <div class="notice-box">
          <div>
            <strong>Demo Transaction Notice:</strong> No real payment was charged and no physical item will be shipped.
          </div>
        </div>

        <div class="confirm-info-grid">
          <div class="confirm-mini-box">
            <h3>Customer Details</h3>
            <p><strong>${escapeHTML(order.customer.name)}</strong></p>
            <p>${escapeHTML(order.customer.address)}</p>
            <p>${escapeHTML(order.customer.postcode)}, ${escapeHTML(order.customer.state)}, Malaysia</p>
            <p class="text-muted" style="margin-top:6px;">${escapeHTML(order.customer.email)} &bull; ${escapeHTML(order.customer.phone)}</p>
          </div>
          <div class="confirm-mini-box">
            <h3>Payment Information</h3>
            <p><strong>Method:</strong> ${escapeHTML(order.paymentLabel)}</p>
            <p><strong>Status:</strong> <span style="color:var(--success);">Simulated Paid (Demo)</span></p>
            <p class="text-muted" style="margin-top:6px;font-size:0.82rem;">
              Always confirm model year, engine spec &amp; part number before installation.
            </p>
          </div>
        </div>

        <h2 style="font-size:1.3rem;margin-bottom:12px;">Purchased Items</h2>
        <div style="margin-bottom:20px;">
          ${order.items
            .map(
              (item) => `
            <div class="summary-mini-item">
              <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" />
              <div class="summary-mini-item__info">
                <div class="summary-mini-item__name">${escapeHTML(item.name)}</div>
                <div class="summary-mini-item__qty">${escapeHTML(item.id)} &bull; ${DATA.formatRM(item.price, true)} &times; ${item.qty}</div>
              </div>
              <strong class="text-accent">${DATA.formatRM(item.lineTotal, true)}</strong>
            </div>
          `
            )
            .join('')}
        </div>

        <div style="max-width:340px;margin-left:auto;">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${DATA.formatRM(order.subtotal, true)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping (${escapeHTML(order.customer.state)})</span>
            <span>${order.shipping === 0 ? 'FREE' : DATA.formatRM(order.shipping, true)}</span>
          </div>
          <div class="summary-row summary-row--total">
            <span>Total Paid (Demo)</span>
            <span>${DATA.formatRM(order.total, true)}</span>
          </div>
        </div>

        <div class="no-print" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;padding-top:20px;border-top:1px solid var(--border);">
          <a href="shop.html" class="btn btn--primary">Continue Shopping</a>
          <a href="index.html" class="btn btn--outline">Back to Home</a>
          <button type="button" class="btn btn--outline" id="print-receipt-btn">Print Demo Receipt</button>
        </div>
      </div>
    `;

    const printBtn = document.getElementById('print-receipt-btn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCheckoutPage();
    initConfirmationPage();
  });
})();
