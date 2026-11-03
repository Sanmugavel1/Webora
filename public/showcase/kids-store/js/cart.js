

const CART_KEY = "lr_cart";
const WISHLIST_KEY = "lr_wishlist";
const COUPON_KEY = "lr_coupon";

const VALID_COUPONS = {
  SAVE10: 10,
  WELCOME15: 15,
  GOLD20: 20
};

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function writeCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateCartBadge();
}

function addToCart(productId, qty) {
  qty = qty || 1;
  const cart = readCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }
  writeCart(cart);
}

function updateCartQty(productId, qty) {
  let cart = readCart();
  if (qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  } else {
    const item = cart.find(i => i.id === productId);
    if (item) item.qty = qty;
  }
  writeCart(cart);
}

function removeFromCart(productId) {
  const cart = readCart().filter(i => i.id !== productId);
  writeCart(cart);
}

function clearCart() {
  writeCart([]);
  localStorage.removeItem(COUPON_KEY);
}

function cartCount() {
  return readCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartItemsWithData() {
  return readCart().map(i => {
    const p = getProductById(i.id);
    return p ? Object.assign({}, p, { qty: i.qty }) : null;
  }).filter(Boolean);
}

function cartSubtotal() {
  return cartItemsWithData().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function cartMrpTotal() {
  return cartItemsWithData().reduce((sum, i) => sum + i.mrp * i.qty, 0);
}

function getAppliedCoupon() {
  return localStorage.getItem(COUPON_KEY) || "";
}

function applyCoupon(code) {
  code = (code || "").trim().toUpperCase();
  if (VALID_COUPONS[code]) {
    localStorage.setItem(COUPON_KEY, code);
    return VALID_COUPONS[code];
  }
  return null;
}

function removeCoupon() {
  localStorage.removeItem(COUPON_KEY);
}

function couponDiscountAmount() {
  const code = getAppliedCoupon();
  if (code && VALID_COUPONS[code]) {
    return Math.round(cartSubtotal() * (VALID_COUPONS[code] / 100));
  }
  return 0;
}

function shippingFee() {
  const sub = cartSubtotal();
  if (sub === 0 || sub >= 599) return 0;
  return 49;
}

function cartGrandTotal() {
  return Math.max(0, cartSubtotal() - couponDiscountAmount() + shippingFee());
}



function readWishlist() {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; } catch (e) { return []; }
}

function writeWishlist(list) {
  try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(list)); } catch (e) {}
  updateWishlistBadge();
}

function toggleWishlist(productId) {
  let list = readWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
  } else {
    list.push(productId);
  }
  writeWishlist(list);
  return list.includes(productId);
}

function isWishlisted(productId) {
  return readWishlist().includes(productId);
}



function updateCartBadge() {
  document.querySelectorAll(".js-cart-count").forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.classList.toggle("is-visible", n > 0);
  });
}

function updateWishlistBadge() {
  document.querySelectorAll(".js-wishlist-count").forEach(el => {
    const n = readWishlist().length;
    el.textContent = n;
    el.classList.toggle("is-visible", n > 0);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  updateWishlistBadge();
});
