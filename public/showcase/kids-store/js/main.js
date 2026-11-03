


const NAV_LINKS = [
  { page: "home", href: "index.html", label: "Home" },
  { page: "shop", href: "shop.html", label: "Shop All" },
  { page: "shop-newborn", href: "shop.html?cat=newborn", label: "New Born" },
  { page: "shop-toys", href: "shop.html?cat=toys", label: "Toys" },
  { page: "shop-clothing", href: "shop.html?cat=kids-fashion", label: "Fashion" },
  { page: "shop-footwear", href: "shop.html?cat=footwear", label: "Footwear" },
  { page: "shop-nursery", href: "shop.html?cat=nursery", label: "Nursery" },
  { page: "shop-strollers", href: "shop.html?cat=strollers", label: "Gear" }
];

function headerHTML(activePage) {
  const navItems = NAV_LINKS.map(l => `<li class="${l.page === activePage ? "active" : ""}"><a href="${l.href}">${l.label}</a></li>`).join("");
  return `
  <div class="topbar">
    <div class="container">
      <div class="topbar-ticker">
        <span>👑 Free Shipping on orders above ₹599</span>
        <span>🎁 Extra 10% off — use code SAVE10</span>
        <span>↩ Easy 30-day returns</span>
        <span>💳 Cash on Delivery available</span>
        <span>👑 Free Shipping on orders above ₹599</span>
        <span>🎁 Extra 10% off — use code SAVE10</span>
        <span>↩ Easy 30-day returns</span>
        <span>💳 Cash on Delivery available</span>
      </div>
      <div class="topbar-links">
        <a href="#">Track Order</a>
        <a href="#">Help Centre</a>
        <a href="#">Store Locator</a>
      </div>
    </div>
  </div>
  <div class="header-main container">
    <a class="logo" href="index.html">
      <span class="crown-mark">👑</span>
      <span><span class="name-gold">Your Brand</span><small>PREMIUM KIDS &amp; BABY STORE</small></span>
    </a>
    <form class="search-bar js-search-form">
      <input type="text" placeholder="Search for toys, clothing, prams and more…">
      <button type="submit" aria-label="Search">🔍</button>
    </form>
    <div class="header-actions">
      <a class="header-action" href="#"><span class="icon">👤</span>Account</a>
      <a class="header-action" href="shop.html"><span class="icon">♡</span>Wishlist<span class="badge-count js-wishlist-count">0</span></a>
      <a class="header-action" href="cart.html"><span class="icon">🛍</span>Cart<span class="badge-count js-cart-count">0</span></a>
      <button type="button" class="header-action mobile-search-toggle" id="mobile-search-toggle" aria-label="Search"><span class="icon">🔍</span>Search</button>
      <button class="mobile-toggle" aria-label="Menu">☰</button>
    </div>
  </div>
  <div class="mobile-search-panel" id="mobile-search-panel">
    <form class="js-search-form">
      <input type="text" placeholder="Search for toys, clothing, prams and more…">
      <button type="submit" aria-label="Search">🔍</button>
    </form>
  </div>
  <nav class="main-nav">
    <ul class="nav-list">${navItems}</ul>
  </nav>`;
}

function footerHTML() {
  return `
  <div class="container footer-top">
    <div>
      <div class="footer-logo"><span class="crown-mark">👑</span> Your Brand</div>
      <p class="about">India's premium destination for baby &amp; kids essentials — from newborn must-haves to festive fashion, toys, footwear and nursery furniture. Trusted by over 2 lakh happy parents.</p>
      <div class="footer-social">
        <a href="#" aria-label="Facebook">f</a>
        <a href="#" aria-label="Instagram">ig</a>
        <a href="#" aria-label="YouTube">yt</a>
        <a href="#" aria-label="Twitter">x</a>
      </div>
    </div>
    <div>
      <h5>Shop</h5>
      <ul>
        <li><a href="shop.html?cat=newborn">New Born Essentials</a></li>
        <li><a href="shop.html?cat=toys">Toys &amp; Games</a></li>
        <li><a href="shop.html?cat=kids-fashion">Kids Fashion</a></li>
        <li><a href="shop.html?cat=footwear">Footwear</a></li>
        <li><a href="shop.html?cat=nursery">Nursery &amp; Furniture</a></li>
        <li><a href="shop.html?cat=maternity">Maternity Wear</a></li>
      </ul>
    </div>
    <div>
      <h5>Customer Service</h5>
      <ul>
        <li><a href="#">Track Your Order</a></li>
        <li><a href="#">Shipping Policy</a></li>
        <li><a href="#">Returns &amp; Refunds</a></li>
        <li><a href="#">FAQs</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>
    </div>
    <div>
      <h5>Company</h5>
      <ul>
        <li><a href="#">About Your Brand</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Store Locator</a></li>
        <li><a href="#">Franchise Enquiry</a></li>
        <li><a href="#">Corporate Gifting</a></li>
      </ul>
    </div>
    <div>
      <h5>Get In Touch</h5>
      <ul>
        <li>📍 2nd Floor, Sunrise Complex, MG Road, Bengaluru, Karnataka 560001</li>
        <li>📞 +91 +91 93455 60306</li>
        <li>✉️ webora99@gmail.com</li>
        <li>🕐 Mon–Sat, 9:30 AM – 7:30 PM</li>
      </ul>
      <div class="payment-icons">
        <span>VISA</span><span>Mastercard</span><span>UPI</span><span>COD</span><span>Net Banking</span>
      </div>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>© 2026 Your Brand Retail Pvt. Ltd. All rights reserved.</span>
    <span>This is a demo e-commerce website designed by Webora for demonstration purposes.</span>
  </div>`;
}

function injectPartials(activePage) {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.innerHTML = headerHTML(activePage);
  if (f) f.innerHTML = footerHTML();
}


function initLaunchOverlay() {
  const overlay = document.getElementById("launch-overlay");
  if (!overlay) return;
  if (sessionStorage.getItem("lr_intro_seen")) {
    overlay.classList.add("no-anim");
    return;
  }
  sessionStorage.setItem("lr_intro_seen", "1");
  setTimeout(() => overlay.classList.add("no-anim"), 2900);
}


function initMobileNav() {
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector("nav.main-nav");
  const searchPanel = document.getElementById("mobile-search-panel");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    if (searchPanel) searchPanel.classList.remove("open");
  });
}


function initMobileSearch() {
  const btn = document.getElementById("mobile-search-toggle");
  const panel = document.getElementById("mobile-search-panel");
  const nav = document.querySelector("nav.main-nav");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => {
    panel.classList.toggle("open");
    if (nav) nav.classList.remove("open");
    if (panel.classList.contains("open")) panel.querySelector("input").focus();
  });
}


function showToast(msg) {
  let toast = document.getElementById("lr-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "lr-toast";
    toast.style.cssText = "position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(20px);background:linear-gradient(135deg,#5b2a86,#a2317f,#d4af37);color:#fff;padding:14px 26px;border-radius:999px;font-size:13.5px;font-weight:600;box-shadow:0 14px 34px rgba(43,20,66,.35);z-index:3000;opacity:0;transition:all .3s ease;pointer-events:none;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  toast.style.transform = "translateX(-50%) translateY(0)";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
  }, 1800);
}


function productCardHTML(p) {
  const off = discountPct(p);
  const wished = isWishlisted(p.id);
  return `
  <div class="product-card" data-id="${p.id}">
    <div class="thumb">
      <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
      ${p.badge ? `<span class="badge-tag ${p.badge}">${p.badge}</span>` : ""}
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="Toggle wishlist">${wished ? "♥" : "♡"}</button>
      <span class="discount-pill">${off}% OFF</span>
    </div>
    <div class="info">
      <span class="p-age">${p.age}</span>
      <a class="p-name" href="product.html?id=${p.id}">${p.name}</a>
      <div class="p-rating"><span class="stars">★ ${p.rating}</span><span>(${p.reviews.toLocaleString("en-IN")})</span></div>
      <div class="p-price-row">
        <span class="p-price">${formatINR(p.price)}</span>
        <span class="p-mrp">${formatINR(p.mrp)}</span>
      </div>
      <button class="add-cart-btn" data-add="${p.id}">Add to Cart</button>
    </div>
  </div>`;
}

function renderGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!products.length) {
    el.innerHTML = `<div class="empty-state"><div class="em-icon">🔍</div><h3>No products found</h3><p>Try adjusting your filters or search term.</p></div>`;
    return;
  }
  el.innerHTML = products.map(productCardHTML).join("");
}

function renderCategoryGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c => `
    <a class="cat-tile" href="shop.html?cat=${c.slug}">
      <div class="cat-img"><img src="${c.icon}" alt="${c.name}" loading="lazy"></div>
      <h4>${c.name}</h4>
      <p>${c.tagline}</p>
    </a>`).join("");
}


document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    const id = addBtn.getAttribute("data-add");
    const p = getProductById(id);
    addToCart(id, 1);
    addBtn.textContent = "✓ Added";
    addBtn.classList.add("in-cart");
    showToast(`${p ? p.name : "Item"} added to cart`);
    setTimeout(() => { addBtn.textContent = "Add to Cart"; addBtn.classList.remove("in-cart"); }, 1400);
  }
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    const id = wishBtn.getAttribute("data-wish");
    const active = toggleWishlist(id);
    wishBtn.classList.toggle("active", active);
    wishBtn.textContent = active ? "♥" : "♡";
    showToast(active ? "Added to wishlist" : "Removed from wishlist");
  }
});


function initCountdown(elId, hours) {
  const el = document.getElementById(elId);
  if (!el) return;
  let target = Number(sessionStorage.getItem("lr_deal_end"));
  if (!target) {
    target = Date.now() + hours * 3600 * 1000;
    sessionStorage.setItem("lr_deal_end", target);
  }
  function tick() {
    let diff = Math.max(0, target - Date.now());
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    el.innerHTML = `
      <div class="box"><strong>${h}</strong><span>Hours</span></div>
      <div class="box"><strong>${m}</strong><span>Mins</span></div>
      <div class="box"><strong>${s}</strong><span>Secs</span></div>`;
    if (diff <= 0) target = Date.now() + hours * 3600 * 1000;
  }
  tick();
  setInterval(tick, 1000);
}


function initHeaderSearch() {
  document.querySelectorAll(".js-search-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = form.querySelector("input").value.trim();
      window.location.href = "shop.html" + (q ? `?q=${encodeURIComponent(q)}` : "");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  injectPartials(document.body.getAttribute("data-page") || "");
  initLaunchOverlay();
  initMobileNav();
  initMobileSearch();
  initHeaderSearch();
  updateCartBadge();
  updateWishlistBadge();
});
