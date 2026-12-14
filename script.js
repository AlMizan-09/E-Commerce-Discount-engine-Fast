// Safe fallback if a network or browser blocks an external image
function gadgetFallback(title) {
  const label = title.replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280"><rect width="400" height="280" fill="#cbd5e1"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#0f172a" font-family="Arial, sans-serif" font-size="18" font-weight="bold">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 20 Electronic Gadgets (Item #17 replaced with working Smart Ambient Light Strip photo)
const products = [
  {
    id: 1,
    name: "Wireless Over-Ear Headphones",
    category: "AUDIO",
    price: 2499,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "True Wireless Earbuds",
    category: "AUDIO",
    price: 1599,
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Portable Bluetooth Speaker",
    category: "AUDIO",
    price: 2199,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Studio Condenser Microphone",
    category: "AUDIO",
    price: 3299,
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    category: "COMPUTING",
    price: 3499,
    img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Wireless Ergonomic Mouse",
    category: "COMPUTING",
    price: 1199,
    img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "4K Ultra HD Webcam",
    category: "COMPUTING",
    price: 2799,
    img: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "27-Inch IPS Monitor",
    category: "COMPUTING",
    price: 14999,
    img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Portable NVMe SSD 1TB",
    category: "COMPUTING",
    price: 6999,
    img: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Dual-Band Wi-Fi 6 Router",
    category: "COMPUTING",
    price: 2999,
    img: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "AMOLED Fitness Smartwatch",
    category: "WEARABLES",
    price: 2899,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Smart Health Band",
    category: "WEARABLES",
    price: 1799,
    img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    name: "VR Mixed Reality Headset",
    category: "WEARABLES",
    price: 18999,
    img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    name: "20000mAh Fast Power Bank",
    category: "ACCESSORIES",
    price: 1699,
    img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 15,
    name: "65W GaN USB-C Charger",
    category: "ACCESSORIES",
    price: 1499,
    img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 16,
    name: "USB-C Multiport Hub",
    category: "ACCESSORIES",
    price: 1899,
    img: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 17,
    name: "Smart RGB Light Bar",
    category: "ACCESSORIES",
    price: 1999,
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 18,
    name: "Smart LED Desk Lamp",
    category: "ACCESSORIES",
    price: 1399,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 19,
    name: "Compact Action Camera",
    category: "COMPUTING",
    price: 9499,
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 20,
    name: "Aluminum Laptop Stand",
    category: "ACCESSORIES",
    price: 1099,
    img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
  }
];

// Coupons Configuration
const coupons = {
  TECH15: { type: "PERCENT", value: 15, minSpend: 0, filterType: "ALL", desc: "15% off on entire cart" },
  MEGA20: { type: "PERCENT", value: 20, minSpend: 4000, filterType: "ALL", desc: "20% off on orders above ₹4,000" },
  AUDIO10: { type: "PERCENT", value: 10, minSpend: 0, filterType: "AUDIO", desc: "10% off on Audio gadgets" }
};

let cart = [];
let appliedCouponCode = null;
let currentFilter = "ALL";
let loggedInUser = null;

// Quick Login Handler (Name + Address only)
function renderLoginUI() {
  const form = document.getElementById("quick-login-form");
  const badge = document.getElementById("logged-in-badge");
  const summaryText = document.getElementById("user-summary-text");

  if (loggedInUser) {
    form.style.display = "none";
    badge.style.display = "flex";
    summaryText.textContent = `${loggedInUser.name} • ${loggedInUser.address}`;
  } else {
    form.style.display = "flex";
    badge.style.display = "none";
  }
}

document.getElementById("quick-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("login-name").value.trim();
  const address = document.getElementById("login-address").value.trim();
  if (!name || !address) return;

  loggedInUser = { name, address };
  renderLoginUI();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  loggedInUser = null;
  document.getElementById("login-name").value = "";
  document.getElementById("login-address").value = "";
  renderLoginUI();
});

function setFilter(filterKey, btnElement) {
  currentFilter = filterKey;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderProducts();
}

function renderProducts() {
  const list = document.getElementById("product-list");

  const filtered = products.filter(p => {
    if (currentFilter === "ALL") return true;
    return p.category === currentFilter;
  });

  list.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img
          src="${p.img}"
          alt="${p.name}"
          onerror="this.onerror=null;this.src='${gadgetFallback(p.name)}';"
        />
      </div>
      <div class="product-body">
        <div>
          <span class="category-badge">${p.category}</span>
          <h3>${p.name}</h3>
          <p class="price">₹${p.price.toLocaleString("en-IN")}</p>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  updateCartUI();
}

function fillCode(code) {
  document.getElementById("promo-input").value = code;
  applyPromo();
}

function applyPromo() {
  const input = document.getElementById("promo-input").value.trim().toUpperCase();
  const msgEl = document.getElementById("promo-message");

  if (!input) {
    appliedCouponCode = null;
    msgEl.textContent = "";
    updateCartUI();
    return;
  }

  if (!coupons[input]) {
    appliedCouponCode = null;
    msgEl.textContent = "Invalid promo code.";
    msgEl.className = "promo-msg msg-error";
    updateCartUI();
    return;
  }

  appliedCouponCode = input;
  updateCartUI();
}

function calculateDiscounts() {
  let subtotal = 0;
  let totalItems = 0;
  let audioSubtotal = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    totalItems += item.qty;
    if (item.category === "AUDIO") {
      audioSubtotal += itemTotal;
    }
  });

  // Rule 1: Bulk Discount (10% if 3+ total items)
  const bulkDiscount = totalItems >= 3 ? Math.round(subtotal * 0.10) : 0;

  // Rule 2: Cart Threshold Discount (Flat ₹500 off above ₹5,000)
  const thresholdDiscount = subtotal > 5000 ? 500 : 0;

  // Rule 3: Promo Code Discount
  let couponDiscount = 0;
  const msgEl = document.getElementById("promo-message");

  if (appliedCouponCode && coupons[appliedCouponCode]) {
    const rule = coupons[appliedCouponCode];
    if (subtotal < rule.minSpend) {
      msgEl.textContent = `Add ₹${(rule.minSpend - subtotal).toLocaleString("en-IN")} more to use ${appliedCouponCode}.`;
      msgEl.className = "promo-msg msg-error";
    } else {
      const eligibleAmount = rule.filterType === "ALL" ? subtotal : audioSubtotal;
      if (eligibleAmount === 0) {
        msgEl.textContent = `Code ${appliedCouponCode} applies only to Audio gadgets.`;
        msgEl.className = "promo-msg msg-error";
      } else {
        couponDiscount = Math.round(eligibleAmount * (rule.value / 100));
        msgEl.textContent = `Applied "${appliedCouponCode}" (${rule.desc})`;
        msgEl.className = "promo-msg msg-success";
      }
    }
  }

  const totalDiscount = bulkDiscount + thresholdDiscount + couponDiscount;
  const finalTotal = Math.max(0, subtotal - totalDiscount);

  return { subtotal, bulkDiscount, thresholdDiscount, couponDiscount, totalDiscount, finalTotal };
}

function updateCartUI() {
  const cartContainer = document.getElementById("cart-items");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="empty-msg">Your cart is empty. Add gadgets to test discounts.</p>`;
    checkoutBtn.disabled = true;
  } else {
    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="item-info">
          <h4>${item.name}</h4>
          <small>${item.category} • ₹${item.price.toLocaleString("en-IN")} × ${item.qty}</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
    checkoutBtn.disabled = false;
  }

  const bill = calculateDiscounts();

  document.getElementById("subtotal").textContent = `₹${bill.subtotal.toLocaleString("en-IN")}`;
  document.getElementById("bulk-discount").textContent = `-₹${bill.bulkDiscount.toLocaleString("en-IN")}`;
  document.getElementById("threshold-discount").textContent = `-₹${bill.thresholdDiscount.toLocaleString("en-IN")}`;
  document.getElementById("coupon-discount").textContent = `-₹${bill.couponDiscount.toLocaleString("en-IN")}`;
  document.getElementById("final-total").textContent = `₹${bill.finalTotal.toLocaleString("en-IN")}`;

  const savedBadge = document.getElementById("total-saved");
  if (bill.totalDiscount > 0) {
    savedBadge.style.display = "block";
    savedBadge.textContent = `You saved ₹${bill.totalDiscount.toLocaleString("en-IN")} on this order!`;
  } else {
    savedBadge.style.display = "none";
  }
}

document.getElementById("apply-promo-btn").addEventListener("click", applyPromo);
document.getElementById("checkout-btn").addEventListener("click", () => {
  const buyerInfo = loggedInUser
    ? `\nCustomer: ${loggedInUser.name}\nAddress: ${loggedInUser.address}`
    : "";
  alert("Order Placed Successfully! Final Amount: " + document.getElementById("final-total").textContent + buyerInfo);
  cart = [];
  appliedCouponCode = null;
  document.getElementById("promo-input").value = "";
  document.getElementById("promo-message").textContent = "";
  updateCartUI();
});

renderLoginUI();
renderProducts();
