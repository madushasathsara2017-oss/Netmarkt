// app.js — NEXMART Premium v2.0

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('nm_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('nm_wishlist') || '[]');
let activeCategory = 'All';
let activeSub = null;
let searchQuery = '';
let sortMode = 'default';
let priceMin = 0;
let priceMax = 90000;
let minRating = 0;
let activeBadges = [];
let inStockOnly = false;
let currentView = 'grid';
let filterPanelOpen = true;
let orderCount = parseInt(localStorage.getItem('nm_orders') || '0');
let isDark = localStorage.getItem('nm_theme') === 'dark';

// ===== LOADING SCREEN =====
function runLoader() {
  const steps = [
    { pct: 15, text: 'Loading products...' },
    { pct: 35, text: 'Setting up categories...' },
    { pct: 60, text: 'Preparing filters...' },
    { pct: 80, text: 'Almost there...' },
    { pct: 100, text: 'Welcome to NEXMART!' }
  ];

  const bar = document.getElementById('loaderBar');
  const txt = document.getElementById('loaderText');
  let i = 0;

  function nextStep() {
    if (i >= steps.length) {
      setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('done');
        setTimeout(() => {
          document.getElementById('loadingScreen').style.display = 'none';
        }, 700);
      }, 400);
      return;
    }
    const s = steps[i++];
    bar.style.width = s.pct + '%';
    txt.textContent = s.text;
    setTimeout(nextStep, 350 + Math.random() * 200);
  }

  setTimeout(nextStep, 300);
}

// ===== THEME =====
function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : '');
  document.getElementById('themeIcon').textContent = isDark ? '☀️' : '🌙';
}

function toggleTheme() {
  isDark = !isDark;
  localStorage.setItem('nm_theme', isDark ? 'dark' : '');
  applyTheme();
  showToast(isDark ? '🌙 Dark mode on' : '☀️ Light mode on');
}

// ===== NAV SCROLL HIDE =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  const cur = window.scrollY;
  if (cur > 200 && cur > lastScroll) nav.classList.add('hide');
  else nav.classList.remove('hide');
  lastScroll = cur;
}, { passive: true });

// ===== SCROLL TO SHOP =====
function scrollToShop() {
  document.getElementById('shopSection').scrollIntoView({ behavior: 'smooth' });
}

// ===== KEYBOARD SHORTCUT =====
window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
    scrollToShop();
  }
  if (e.key === 'Escape') closeAll();
});

// ===== BUILD CATEGORIES =====
function buildCategoryList() {
  const container = document.getElementById('catList');
  const entries = Object.entries(CATEGORIES);

  container.innerHTML = entries.map(([cat, data]) => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <div class="cat-group">
        <div style="display:flex;align-items:center;gap:0;">
          <button class="cat-item ${cat === activeCategory && !activeSub ? 'active' : ''}"
                  onclick="setCategory('${cat}', null)" style="flex:1">
            <span>${data.icon} ${cat}</span>
            <span class="cat-num">${count}</span>
          </button>
          <button class="cat-expand-btn" id="expand-${cat.replace(/\s/g,'_')}"
                  onclick="toggleSubcats('${cat}')">▶</button>
        </div>
        <div class="sub-cats" id="subs-${cat.replace(/\s/g,'_')}">
          ${data.sub.map(s => `
            <button class="sub-cat-btn ${activeSub === s ? 'active' : ''}"
                    onclick="setCategory('${cat}', '${s}')">${s}</button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function toggleSubcats(cat) {
  const key = cat.replace(/\s/g,'_');
  const subs = document.getElementById(`subs-${key}`);
  const btn = document.getElementById(`expand-${key}`);
  subs.classList.toggle('open');
  btn.classList.toggle('open');
}

function setCategory(cat, sub) {
  activeCategory = cat;
  activeSub = sub;
  buildCategoryList();
  updateAllCatButtons();
  renderProducts();
  updateActiveFilters();
}

function updateAllCatButtons() {
  document.querySelectorAll('.cat-item.all-cat').forEach(b => {
    b.classList.toggle('active', activeCategory === 'All');
  });
}

// ===== BUILD CATEGORY SHOWCASE =====
function buildCatShowcase() {
  const container = document.getElementById('catShowcase');
  container.innerHTML = Object.entries(CATEGORIES).map(([cat, data], i) => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <div class="cs-card" style="animation-delay:${i*0.05}s" onclick="setCategory('${cat}', null); scrollToShop()">
        <span class="cs-icon">${data.icon}</span>
        <div class="cs-name">${cat}</div>
        <div class="cs-count">${count} products</div>
      </div>
    `;
  }).join('');
}

// ===== PRICE RANGE =====
function initPriceRange() {
  const minEl = document.getElementById('priceMin');
  const maxEl = document.getElementById('priceMax');

  function update() {
    priceMin = parseInt(minEl.value);
    priceMax = parseInt(maxEl.value);
    if (priceMin > priceMax - 500) {
      if (document.activeElement === minEl) priceMin = priceMax - 500;
      else priceMax = priceMin + 500;
      minEl.value = priceMin;
      maxEl.value = priceMax;
    }
    document.getElementById('priceMinDisplay').textContent = priceMin.toLocaleString();
    document.getElementById('priceMaxDisplay').textContent = priceMax.toLocaleString();
    updateRangeFill();
    renderProducts();
    updateActiveFilters();
  }

  minEl.addEventListener('input', update);
  maxEl.addEventListener('input', update);
  updateRangeFill();
}

function updateRangeFill() {
  const fill = document.getElementById('rangeFill');
  const pct1 = (priceMin / 90000) * 100;
  const pct2 = (priceMax / 90000) * 100;
  fill.style.left = pct1 + '%';
  fill.style.width = (pct2 - pct1) + '%';
}

function setPrice(min, max) {
  priceMin = min;
  priceMax = max;
  document.getElementById('priceMin').value = min;
  document.getElementById('priceMax').value = max;
  document.getElementById('priceMinDisplay').textContent = min.toLocaleString();
  document.getElementById('priceMaxDisplay').textContent = max.toLocaleString();
  updateRangeFill();
  renderProducts();
  updateActiveFilters();
}

// ===== RATING FILTER =====
function setRating(r) {
  minRating = r;
  document.querySelectorAll('.rating-opt').forEach(b => {
    b.classList.toggle('active', parseFloat(b.dataset.r) === r);
  });
  renderProducts();
  updateActiveFilters();
}

// ===== BADGE FILTER =====
function updateBadgeFilter() {
  activeBadges = Array.from(document.querySelectorAll('.badge-checks input:checked')).map(cb => cb.value);
  renderProducts();
  updateActiveFilters();
}

// ===== ACTIVE FILTERS CHIPS =====
function updateActiveFilters() {
  const container = document.getElementById('activeFilters');
  const chips = [];

  if (activeCategory !== 'All') {
    chips.push({ label: `${CATEGORIES[activeCategory]?.icon} ${activeCategory}`, clear: () => setCategory('All', null) });
  }
  if (activeSub) {
    chips.push({ label: activeSub, clear: () => setCategory(activeCategory, null) });
  }
  if (priceMin > 0 || priceMax < 90000) {
    chips.push({ label: `Rs.${(priceMin/1000).toFixed(0)}K–${(priceMax/1000).toFixed(0)}K`, clear: () => setPrice(0, 90000) });
  }
  if (minRating > 0) {
    chips.push({ label: `★ ${minRating}+`, clear: () => setRating(0) });
  }
  activeBadges.forEach(b => {
    chips.push({ label: b, clear: () => {
      document.querySelector(`.badge-checks input[value="${b}"]`).checked = false;
      updateBadgeFilter();
    }});
  });
  if (inStockOnly) {
    chips.push({ label: 'In Stock', clear: () => { document.getElementById('inStockOnly').checked = false; inStockOnly = false; renderProducts(); } });
  }

  container.innerHTML = chips.map((c, i) => `
    <div class="active-filter-chip">
      ${c.label}
      <button onclick="filterChipClear(${i})">✕</button>
    </div>
  `).join('');

  window._filterChipClears = chips.map(c => c.clear);

  const count = chips.length;
  const badge = document.getElementById('activeFilterCount');
  badge.textContent = count;
  badge.style.display = count ? 'inline-flex' : 'none';
}

function filterChipClear(i) { window._filterChipClears[i]?.(); }

function clearAllFilters() {
  setCategory('All', null);
  setPrice(0, 90000);
  setRating(0);
  activeBadges = [];
  document.querySelectorAll('.badge-checks input').forEach(cb => cb.checked = false);
  inStockOnly = false;
  document.getElementById('inStockOnly').checked = false;
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  renderProducts();
  updateActiveFilters();
  showToast('Filters cleared');
}

// ===== FILTER PANEL TOGGLE =====
function toggleFilterPanel() {
  filterPanelOpen = !filterPanelOpen;
  const panel = document.getElementById('filterPanel');
  const btn = document.getElementById('filterToggle');
  const isMobile = window.innerWidth <= 1100;

  if (isMobile) {
    panel.classList.toggle('open', filterPanelOpen);
    document.getElementById('overlay').classList.toggle('open', filterPanelOpen);
  } else {
    panel.classList.toggle('hidden', !filterPanelOpen);
  }
  btn.classList.toggle('open', filterPanelOpen);
}

// ===== ACCORDION SECTIONS =====
function toggleSection(id) {
  const body = document.getElementById(`section-${id}`);
  const chevron = document.getElementById(`chevron-${id}`);
  body.classList.toggle('collapsed');
  chevron.classList.toggle('rotated');
}

// ===== FILTERING & SORTING =====
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory);
  if (activeSub && !activeSub.startsWith('All')) list = list.filter(p => p.sub === activeSub);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sub.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      (p.tags && p.tags.some(t => t.includes(q)))
    );
  }

  list = list.filter(p => p.price >= priceMin && p.price <= priceMax);
  if (minRating > 0) list = list.filter(p => p.rating >= minRating);
  if (activeBadges.length) list = list.filter(p => p.badge && activeBadges.includes(p.badge));
  if (inStockOnly) list = list.filter(p => p.stock > 0);

  switch (sortMode) {
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
    case 'reviews':    list.sort((a,b) => b.reviews - a.reviews); break;
    case 'name':       list.sort((a,b) => a.name.localeCompare(b.name)); break;
    case 'discount':
      list.sort((a,b) => {
        const da = a.originalPrice ? (1 - a.price/a.originalPrice) : 0;
        const db = b.originalPrice ? (1 - b.price/b.originalPrice) : 0;
        return db - da;
      });
      break;
  }

  return list;
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const list = getFilteredProducts();

  document.getElementById('productCount').textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
  document.getElementById('inStockOnly').onchange = () => { inStockOnly = document.getElementById('inStockOnly').checked; renderProducts(); updateActiveFilters(); };

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="empty-emoji">😕</span>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search query.</p>
        <br/>
        <button class="btn-primary" onclick="clearAllFilters()" style="display:inline-block;width:auto;padding:0.7rem 1.5rem">Clear Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => {
    const stars = renderStars(p.rating);
    const inWl = wishlist.some(w => w.id === p.id);
    const discount = p.originalPrice ? Math.round((1 - p.price/p.originalPrice)*100) : null;
    const badgeClass = p.badge ? `badge-${p.badge.replace(/\s/g,'-')}` : '';
    const stockPct = Math.min(100, (p.stock / 30) * 100);
    const stockColor = stockPct > 60 ? '#16a34a' : stockPct > 25 ? '#f59e0b' : '#ef4444';

    return `
      <div class="product-card" style="animation-delay:${Math.min(i,12)*0.04}s" onclick="openDetail(${p.id})">
        <div class="img-wrap">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300'"/>
          ${p.badge ? `<span class="card-badge ${badgeClass}">${p.badge}</span>` : ''}
          <div class="card-actions" onclick="event.stopPropagation()">
            <button class="action-btn ${inWl ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id})" title="Wishlist">
              ${inWl ? '♥' : '♡'}
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-cat">${p.category}</span>
            <div class="card-rating">
              <span class="stars-mini">${stars}</span>
              <span class="review-count">(${p.reviews.toLocaleString()})</span>
            </div>
          </div>
          <div class="card-name">${p.name}</div>
          <div class="card-desc">${p.description}</div>
          ${p.stock < 10 ? `<div class="stock-bar"><div class="stock-fill" style="width:${stockPct}%;background:${stockColor}"></div></div>` : ''}
          <div class="card-footer">
            <div class="price-block">
              <div class="card-price">Rs. ${p.price.toLocaleString()}</div>
              ${p.originalPrice ? `
                <div>
                  <span class="card-original">Rs. ${p.originalPrice.toLocaleString()}</span>
                  <span class="card-discount"> −${discount}%</span>
                </div>` : ''}
            </div>
            <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+ Add</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.className = `product-grid${currentView === 'list' ? ' list-view' : ''}`;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '★'.repeat(full);
  if (half) s += '½';
  s += '☆'.repeat(5 - full - (half ? 1 : 0));
  return s;
}

// ===== VIEW TOGGLE =====
function setView(v) {
  currentView = v;
  document.getElementById('gridViewBtn').classList.toggle('active', v === 'grid');
  document.getElementById('listViewBtn').classList.toggle('active', v === 'list');
  renderProducts();
}

// ===== PRODUCT DETAIL MODAL =====
function openDetail(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const discount = p.originalPrice ? Math.round((1 - p.price/p.originalPrice)*100) : null;
  const inWl = wishlist.some(w => w.id === p.id);
  const badgeClass = p.badge ? `badge-${p.badge.replace(/\s/g,'-')}` : '';

  document.getElementById('detailContent').innerHTML = `
    <button class="dm-close" onclick="closeDetail()">✕</button>
    <div class="dm-inner">
      <div class="dm-gallery">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/500'"/>
        ${p.badge ? `<div class="dm-gallery-badge"><span class="card-badge ${badgeClass}">${p.badge}</span></div>` : ''}
      </div>
      <div class="dm-info">
        <div class="dm-cat">${CATEGORIES[p.category]?.icon} ${p.category} — ${p.sub}</div>
        <h2 class="dm-name">${p.name}</h2>
        <div class="dm-rating-row">
          <span class="dm-stars">${renderStars(p.rating)}</span>
          <span class="dm-rating-num">${p.rating}</span>
          <span class="dm-reviews">(${p.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="dm-price-row">
          <span class="dm-price">Rs. ${p.price.toLocaleString()}</span>
          ${p.originalPrice ? `<span class="dm-original">Rs. ${p.originalPrice.toLocaleString()}</span><span class="dm-save">Save ${discount}%</span>` : ''}
        </div>
        <p class="dm-desc">${p.description}</p>
        <div class="dm-tags">
          <span class="dm-tag">📦 Brand: ${p.brand || 'NEXMART'}</span>
          ${p.tags.map(t => `<span class="dm-tag">#${t}</span>`).join('')}
        </div>
        <div class="dm-stock">${p.stock > 10 ? `${p.stock} in stock` : p.stock > 0 ? `Only ${p.stock} left!` : 'Out of Stock'}</div>
        <div class="dm-actions">
          <button class="btn-primary" onclick="addToCart(${p.id}); closeDetail()">+ Add to Cart</button>
          <button class="dm-wl-btn ${inWl ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id}); this.textContent = wishlist.some(w=>w.id===${p.id}) ? '♥ Saved' : '♡ Save'">
            ${inWl ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('detailModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('detailModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== CART =====
function saveCart() { localStorage.setItem('nm_cart', JSON.stringify(cart)); }

function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, category: p.category, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast(`✓ ${p.name.slice(0,30)}... added!`);

  // bounce animation
  const badge = document.getElementById('cartCount');
  badge.style.transform = 'scale(1.6)';
  setTimeout(() => badge.style.transform = '', 200);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartBadge();
  renderCartItems();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartBadge();
  renderCartItems();
  showToast('Cart cleared');
}

function updateCartBadge() {
  const total = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function renderCartItems() {
  const c = document.getElementById('cartItems');

  if (!cart.length) {
    c.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon">🛒</div><strong>Cart is empty</strong><p>Add products to get started!</p></div>`;
    document.getElementById('cartSubtotal').textContent = 'Rs. 0';
    document.getElementById('cartDelivery').textContent = '—';
    document.getElementById('cartTotal').textContent = 'Rs. 0';
    return;
  }

  c.innerHTML = cart.map(item => `
    <div class="panel-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.style.background='#eee'"/>
      <div class="pi-info">
        <div class="pi-cat">${item.category}</div>
        <div class="pi-name">${item.name}</div>
        <div class="pi-price">Rs. ${(item.price * item.qty).toLocaleString()}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="remove-pi" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  const sub = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const delivery = sub >= 5000 ? 0 : 350;
  const total = sub + delivery;

  document.getElementById('cartSubtotal').textContent = `Rs. ${sub.toLocaleString()}`;
  document.getElementById('cartDelivery').textContent = delivery === 0 ? '🎉 Free' : `Rs. ${delivery}`;
  document.getElementById('cartTotal').textContent = `Rs. ${total.toLocaleString()}`;
}

function openCart() {
  renderCartItems();
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

// ===== WISHLIST =====
function saveWishlist() { localStorage.setItem('nm_wishlist', JSON.stringify(wishlist)); }

function toggleWishlist(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx === -1) {
    wishlist.push({ id: p.id, name: p.name, price: p.price, image: p.image, category: p.category });
    showToast('♥ Added to wishlist!');
  } else {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  }
  saveWishlist();
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  document.getElementById('wishlistCount').textContent = wishlist.length;
}

function renderWishlistItems() {
  const c = document.getElementById('wishlistItems');
  if (!wishlist.length) {
    c.innerHTML = `<div class="panel-empty"><div class="panel-empty-icon">♡</div><strong>Wishlist is empty</strong><p>Click ♡ on any product to save it.</p></div>`;
    return;
  }
  c.innerHTML = wishlist.map(item => `
    <div class="panel-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.style.background='#eee'"/>
      <div class="pi-info">
        <div class="pi-cat">${item.category}</div>
        <div class="pi-name">${item.name}</div>
        <div class="pi-price">Rs. ${item.price.toLocaleString()}</div>
        <button class="qty-btn" style="margin-top:0.5rem;width:auto;padding:0.3rem 0.7rem;font-size:0.75rem;border-radius:6px"
                onclick="addToCart(${item.id}); closeWishlist()">+ Cart</button>
      </div>
      <button class="remove-pi" onclick="toggleWishlist(${item.id})">✕</button>
    </div>
  `).join('');
}

function openWishlist() {
  renderWishlistItems();
  document.getElementById('wishlistPanel').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeWishlist() {
  document.getElementById('wishlistPanel').classList.remove('open');
}

// ===== CHECKOUT =====
function openCheckout() {
  if (!cart.length) { showToast('Your cart is empty!'); return; }
  closeCart();

  const items = document.getElementById('checkoutItems');
  const totals = document.getElementById('checkoutTotals');
  const sub = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const delivery = sub >= 5000 ? 0 : 350;

  items.innerHTML = cart.map(item => `
    <div class="oi-row">
      <img src="${item.image}" alt="${item.name}" onerror="this.style.background='#eee'"/>
      <div class="oi-info">
        <div class="oi-name">${item.name}</div>
        <div class="oi-qty">× ${item.qty}</div>
      </div>
      <div class="oi-price">Rs. ${(item.price*item.qty).toLocaleString()}</div>
    </div>
  `).join('');

  totals.innerHTML = `
    <div class="ot-row"><span>Subtotal</span><span>Rs. ${sub.toLocaleString()}</span></div>
    <div class="ot-row"><span>Delivery</span><span>${delivery === 0 ? '🎉 Free' : 'Rs. '+delivery}</span></div>
    <div class="ot-row total"><span>Total</span><span>Rs. ${(sub+delivery).toLocaleString()}</span></div>
  `;

  document.getElementById('checkoutModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('open');
  document.body.style.overflow = '';
}

function placeOrder() {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();

  if (!name) { showToast('Please enter your name!'); document.getElementById('cName').focus(); return; }
  if (!email || !email.includes('@')) { showToast('Please enter a valid email!'); document.getElementById('cEmail').focus(); return; }

  orderCount++;
  const sub = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const delivery = sub >= 5000 ? 0 : 350;
  const total = sub + delivery;
  const payMethod = document.querySelector('input[name="pay"]:checked')?.value || 'card';

  const order = { id: orderCount, name, email, items: [...cart], total, delivery, payMethod, date: new Date().toLocaleString() };
  const orders = JSON.parse(localStorage.getItem('nm_orders_list') || '[]');
  orders.push(order);
  localStorage.setItem('nm_orders_list', JSON.stringify(orders));
  localStorage.setItem('nm_orders', String(orderCount));

  cart = [];
  saveCart();
  updateCartBadge();
  closeCheckout();

  document.getElementById('successMsg').innerHTML = `Your order has been confirmed, <strong>${name}</strong>!`;
  document.getElementById('successMeta').innerHTML = `
    <div class="sm-row"><span>Order ID</span><span><strong>#NM${String(orderCount).padStart(5,'0')}</strong></span></div>
    <div class="sm-row"><span>Total</span><span><strong>Rs. ${total.toLocaleString()}</strong></span></div>
    <div class="sm-row"><span>Payment</span><span>${payMethod === 'card' ? '💳 Card' : payMethod === 'bank' ? '🏦 Bank' : '💵 COD'}</span></div>
    <div class="sm-row"><span>Confirmation</span><span>${email}</span></div>
  `;

  document.getElementById('successModal').classList.add('open');
  document.body.style.overflow = 'hidden';

  ['cName','cEmail','cPhone','cAddr','cCity','cPostal'].forEach(id => { document.getElementById(id).value = ''; });
}

function closeSuccess() {
  document.getElementById('successModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== CLOSE ALL =====
function closeAll() {
  closeCart();
  closeWishlist();
  if (window.innerWidth <= 1100 && filterPanelOpen) {
    filterPanelOpen = false;
    document.getElementById('filterPanel').classList.remove('open');
    document.getElementById('filterToggle').classList.remove('open');
  }
  document.getElementById('overlay').classList.remove('open');
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  stack.appendChild(el);

  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.cs-card, .feat, .footer-top > *').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  runLoader();

  initPriceRange();
  buildCategoryList();
  buildCatShowcase();
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  updateActiveFilters();

  // Search debounced
  let st;
  document.getElementById('searchInput').addEventListener('input', e => {
    clearTimeout(st);
    searchQuery = e.target.value.trim();
    st = setTimeout(() => { renderProducts(); updateActiveFilters(); }, 300);
  });

  // Sort
  document.getElementById('sortSelect').addEventListener('change', e => {
    sortMode = e.target.value;
    renderProducts();
  });

  // Stock filter
  document.getElementById('inStockOnly').addEventListener('change', e => {
    inStockOnly = e.target.checked;
    renderProducts();
    updateActiveFilters();
  });

  // Close detail on overlay click
  document.getElementById('detailModal').addEventListener('click', e => {
    if (e.target === document.getElementById('detailModal')) closeDetail();
  });
  document.getElementById('checkoutModal').addEventListener('click', e => {
    if (e.target === document.getElementById('checkoutModal')) closeCheckout();
  });
  document.getElementById('successModal').addEventListener('click', e => {
    if (e.target === document.getElementById('successModal')) closeSuccess();
  });

  setTimeout(initScrollAnimations, 2000);
});
