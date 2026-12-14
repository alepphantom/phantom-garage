/**
 * PHANTOM GARAGE — Shopping Cart Engine (localStorage Persistence)
 */

window.PHANTOM_CART = (function () {
  'use strict';

  const STORAGE_KEY = 'phantom_garage_cart_v1';
  const FREE_SHIPPING_THRESHOLD = 350;
  const PENINSULAR_SHIPPING = 12;
  const EAST_MY_SHIPPING = 22;
  const EAST_MY_STATES = ['Sabah', 'Sarawak', 'W.P. Labuan'];

  function readCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      // Validate items against current catalogue
      return parsed
        .filter((item) => item && typeof item.id === 'string' && Number(item.qty) > 0)
        .map((item) => ({
          id: item.id,
          qty: Math.max(1, Math.min(99, Math.floor(Number(item.qty))))
        }))
        .filter((item) => Boolean(window.PHANTOM_DATA.getProductById(item.id)));
    } catch (err) {
      console.warn('Cart storage read error:', err);
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('Cart storage write error:', err);
    }
    syncCartBadges();
    window.dispatchEvent(new CustomEvent('phantom:cart-updated', { detail: { items } }));
  }

  function getDetailedItems() {
    const raw = readCart();
    return raw
      .map((entry) => {
        const product = window.PHANTOM_DATA.getProductById(entry.id);
        if (!product) return null;
        return {
          ...product,
          qty: entry.qty,
          lineTotal: product.price * entry.qty
        };
      })
      .filter(Boolean);
  }

  function addItem(productId, qty = 1) {
    const product = window.PHANTOM_DATA.getProductById(productId);
    if (!product) return false;

    const addQty = Math.max(1, Math.floor(Number(qty) || 1));
    const cart = readCart();
    const existing = cart.find((item) => item.id === productId);

    if (existing) {
      existing.qty = Math.min(product.stockCount || 99, existing.qty + addQty);
    } else {
      cart.push({ id: productId, qty: Math.min(product.stockCount || 99, addQty) });
    }

    writeCart(cart);
    showToast(`Added ${product.name} (${addQty}x) to cart.`, true);
    return true;
  }

  function updateQuantity(productId, newQty) {
    const product = window.PHANTOM_DATA.getProductById(productId);
    if (!product) return;

    const qty = Math.floor(Number(newQty));
    if (isNaN(qty) || qty <= 0) {
      removeItem(productId);
      return;
    }

    const cappedQty = Math.min(product.stockCount || 99, qty);
    const cart = readCart();
    const item = cart.find((i) => i.id === productId);
    if (item) {
      item.qty = cappedQty;
      writeCart(cart);
    }
  }

  function removeItem(productId) {
    const product = window.PHANTOM_DATA.getProductById(productId);
    const cart = readCart().filter((i) => i.id !== productId);
    writeCart(cart);
    if (product) {
      showToast(`Removed ${product.name} from cart.`, false);
    }
  }

  function clearCart() {
    writeCart([]);
  }

  function getItemCount() {
    return readCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return getDetailedItems().reduce((sum, item) => sum + item.lineTotal, 0);
  }

  function calculateShipping(subtotal, state = '') {
    if (subtotal <= 0) return 0;
    const isEastMY = EAST_MY_STATES.includes(state);
    if (!isEastMY && subtotal >= FREE_SHIPPING_THRESHOLD) {
      return 0;
    }
    return isEastMY ? EAST_MY_SHIPPING : PENINSULAR_SHIPPING;
  }

  function syncCartBadges() {
    const count = getItemCount();
    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = String(count);
    });
  }

  function showToast(message, withCartLink = true) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';

    const msgSpan = document.createElement('span');
    msgSpan.textContent = message;
    toast.appendChild(msgSpan);

    if (withCartLink && !window.location.pathname.endsWith('cart.html')) {
      const link = document.createElement('a');
      link.href = 'cart.html';
      link.className = 'toast__action';
      link.textContent = 'View Cart';
      toast.appendChild(link);
    }

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  }

  document.addEventListener('DOMContentLoaded', syncCartBadges);

  return {
    FREE_SHIPPING_THRESHOLD,
    PENINSULAR_SHIPPING,
    EAST_MY_SHIPPING,
    EAST_MY_STATES,
    readCart,
    getDetailedItems,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemCount,
    getSubtotal,
    calculateShipping,
    syncCartBadges,
    showToast
  };
})();
