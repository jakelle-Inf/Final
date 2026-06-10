/* ============================================
   BrewNest Café — main.js
   Author: BSIT 2nd Year Students
   Bayugan City, Agusan del Sur
   ============================================ */

/* ============================================
   DATA — MENU ITEMS
   ============================================ */
const menuItems = [
  { cat: 'coffee', icon: '☕', tag: 'Hot Coffee', name: 'Signature Espresso',    desc: 'Double shot, rich & bold Arabica blend',           price: '₱95'  },
  { cat: 'coffee', icon: '🫖', tag: 'Hot Coffee', name: 'Café Americano',         desc: 'Espresso diluted with hot water, clean finish',    price: '₱85'  },
  { cat: 'coffee', icon: '🍵', tag: 'Hot Coffee', name: 'Caramel Macchiato',      desc: 'Vanilla milk, espresso, caramel drizzle',          price: '₱120' },
  { cat: 'coffee', icon: '☕', tag: 'Hot Coffee', name: 'Spanish Latte',          desc: 'Espresso with condensed milk & full cream',        price: '₱130' },
  { cat: 'cold',   icon: '🧊', tag: 'Cold Drink', name: 'Cold Brew',              desc: 'Steeped 12 hrs, smooth & low acidity',             price: '₱110' },
  { cat: 'cold',   icon: '🥤', tag: 'Cold Drink', name: 'Iced Brown Sugar Latte', desc: 'Oat milk, cinnamon brown sugar espresso',          price: '₱145' },
  { cat: 'cold',   icon: '🧋', tag: 'Cold Drink', name: 'Matcha Latte',           desc: 'Japanese grade matcha, oat or full cream',         price: '₱140' },
  { cat: 'cold',   icon: '🍋', tag: 'Cold Drink', name: 'Calamansi Soda',         desc: 'Local citrus, mint, sparkling water',              price: '₱85'  },
  { cat: 'food',   icon: '🥪', tag: 'Food',       name: 'Club Sandwich',           desc: 'Triple layer, ham, egg, tomato, cheese',           price: '₱180' },
  { cat: 'food',   icon: '🍝', tag: 'Food',       name: 'Pasta Aglio e Olio',      desc: 'Garlic, olive oil, parmesan, chili flakes',        price: '₱160' },
  { cat: 'food',   icon: '🥗', tag: 'Food',       name: 'Caesar Salad',            desc: 'Romaine, croutons, caesar dressing',               price: '₱150' },
  { cat: 'pastry', icon: '🥐', tag: 'Pastry',     name: 'Butter Croissant',        desc: 'Flaky, buttery, baked fresh daily',                price: '₱65'  },
  { cat: 'pastry', icon: '🧇', tag: 'Pastry',     name: 'Belgian Waffle',          desc: 'With whipped cream & fresh strawberry',            price: '₱110' },
  { cat: 'pastry', icon: '🍰', tag: 'Pastry',     name: 'Basque Cheesecake',       desc: 'Creamy, burnt top, perfectly jiggly',              price: '₱130' },
];

/* ============================================
   DATA — SHOP PRODUCTS
   ============================================ */
const products = [
  { cat: 'beans', icon: '☕', name: 'Mindanao Dark Roast 250g',    price: '₱380',   orig: '₱420',   sold: '1.2k sold', badge: 'HOT',  badgeType: ''     },
  { cat: 'beans', icon: '🌱', name: 'Single Origin Robusta 250g',  price: '₱340',   orig: '₱380',   sold: '860 sold',  badge: 'NEW',  badgeType: 'new'  },
  { cat: 'beans', icon: '🫘', name: 'Arabica Blend 500g',           price: '₱680',   orig: '₱750',   sold: '500 sold',  badge: 'SALE', badgeType: ''     },
  { cat: 'merch', icon: '🧢', name: 'BrewNest Cap',                 price: '₱280',   orig: '₱350',   sold: '320 sold',  badge: 'BEST', badgeType: 'best' },
  { cat: 'merch', icon: '👕', name: 'BrewNest Tee — Unisex',        price: '₱380',   orig: '₱450',   sold: '210 sold',  badge: 'NEW',  badgeType: 'new'  },
  { cat: 'merch', icon: '🎁', name: 'Gift Set — Mug + Beans',       price: '₱590',   orig: '₱680',   sold: '98 sold',   badge: 'HOT',  badgeType: ''     },
  { cat: 'kit',   icon: '⚗️', name: 'Aeropress Starter Kit',        price: '₱1,250', orig: '₱1,450', sold: '75 sold',   badge: 'SALE', badgeType: ''     },
  { cat: 'kit',   icon: '☕', name: 'Pour Over Set + Kettle',        price: '₱980',   orig: '₱1,200', sold: '110 sold',  badge: 'HOT',  badgeType: ''     },
];

/* ============================================
   RENDER MENU CARDS
   ============================================ */
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menu-grid');
  const filtered = filter === 'all'
    ? menuItems
    : menuItems.filter(item => item.cat === filter);

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div class="menu-img">${item.icon}</div>
      <div class="menu-body">
        <div class="menu-tag">${item.tag}</div>
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>
        <div class="menu-footer">
          <span class="menu-price">${item.price}</span>
          <button class="add-btn" onclick="addToCart('${item.name}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterMenu(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

/* ============================================
   RENDER PRODUCT CARDS
   ============================================ */
function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.cat === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-badge ${p.badgeType}">${p.badge}</div>
      <div class="product-img">${p.icon}</div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-rating">★★★★★ <span>(4.9)</span></div>
        <div class="product-price-row">
          <span class="product-price">${p.price}</span>
          <span class="product-orig">${p.orig}</span>
        </div>
        <div class="product-sold">${p.sold}</div>
        <button class="product-btn" onclick="addToCart('${p.name}')">🛒 Add to Cart</button>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

/* ============================================
   CART TOAST NOTIFICATION
   ============================================ */
let toastTimer;

function addToCart(name) {
  const toast = document.getElementById('cart-toast');
  toast.textContent = `🛒 "${name}" added!`;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ============================================
   CONTACT FORM SUBMIT
   ============================================ */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target;

  btn.textContent = '✅ Message Sent!';
  btn.style.background = '#2e7d32';

  setTimeout(() => {
    btn.textContent = 'Send Message ☕';
    btn.style.background = '';
  }, 3000);
}

/* ============================================
   HAMBURGER MENU TOGGLE
   ============================================ */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================
   BACK TO TOP BUTTON VISIBILITY
   ============================================ */
window.addEventListener('scroll', () => {
  const btn = document.getElementById('back-top');
  btn.classList.toggle('visible', window.scrollY > 400);
});

/* ============================================
   INITIALISE — Run on page load
   ============================================ */
renderMenu();
renderProducts();
