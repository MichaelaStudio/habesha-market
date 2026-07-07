// ============================================
// HABESHA MARKET - Ethiopian E-Commerce App
// Complete JavaScript Application
// ============================================

// ---- PRODUCT DATA ----
const products = [

  { id: 18, name: 'New Habesha Product', category: 'clothing', price: 35.00, priceETB: '2,000 ETB', description: 'A beautiful new traditional Habesha product.', image: 'images/cloth10.jpg', rating: 5.0, badge: 'new', reviews: 0 },
  { id: 19, name: 'Traditional Cloth 1', category: 'clothing', price: 40.00, priceETB: '2,300 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth1.jpg', rating: 5.0, badge: 'new', reviews: 0 },
  { id: 20, name: 'Traditional Cloth 2', category: 'clothing', price: 45.00, priceETB: '2,500 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth2.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 21, name: 'Traditional Cloth 3', category: 'clothing', price: 50.00, priceETB: '2,800 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth3.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 22, name: 'Traditional Cloth 4', category: 'clothing', price: 55.00, priceETB: '3,100 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth4.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 23, name: 'Traditional Cloth 5', category: 'clothing', price: 60.00, priceETB: '3,400 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth5.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 24, name: 'Traditional Cloth 6', category: 'clothing', price: 65.00, priceETB: '3,700 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth6.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 25, name: 'Traditional Cloth 7', category: 'clothing', price: 70.00, priceETB: '4,000 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth7.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 26, name: 'Traditional Cloth 8', category: 'clothing', price: 75.00, priceETB: '4,300 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth8.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 27, name: 'Traditional Cloth 9', category: 'clothing', price: 80.00, priceETB: '4,600 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth9.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 28, name: 'Traditional Cloth 10', category: 'clothing', price: 85.00, priceETB: '4,900 ETB', description: 'Habesha traditional clothing.', image: 'images/cloth10.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 29, name: 'Traditional Food 1', category: 'food', price: 15.00, priceETB: '850 ETB', description: 'Authentic Ethiopian food.', image: 'images/food1.jpg', rating: 5.0, badge: 'popular', reviews: 0 },
  { id: 30, name: 'Traditional Food 2', category: 'food', price: 16.00, priceETB: '900 ETB', description: 'Authentic Ethiopian food.', image: 'images/food2.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 31, name: 'Traditional Food 3', category: 'food', price: 17.00, priceETB: '950 ETB', description: 'Authentic Ethiopian food.', image: 'images/food3.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 32, name: 'Traditional Food 4', category: 'food', price: 18.00, priceETB: '1,000 ETB', description: 'Authentic Ethiopian food.', image: 'images/food4.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 33, name: 'Traditional Food 5', category: 'food', price: 19.00, priceETB: '1,050 ETB', description: 'Authentic Ethiopian food.', image: 'images/food5.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 34, name: 'Traditional Food 6', category: 'food', price: 20.00, priceETB: '1,100 ETB', description: 'Authentic Ethiopian food.', image: 'images/food6.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 35, name: 'Traditional Food 7', category: 'food', price: 21.00, priceETB: '1,150 ETB', description: 'Authentic Ethiopian food.', image: 'images/food7.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 36, name: 'Traditional Food 8', category: 'food', price: 22.00, priceETB: '1,200 ETB', description: 'Authentic Ethiopian food.', image: 'images/food8.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 37, name: 'Traditional Food 9', category: 'food', price: 23.00, priceETB: '1,250 ETB', description: 'Authentic Ethiopian food.', image: 'images/food9.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 38, name: 'Traditional Food 10', category: 'food', price: 24.00, priceETB: '1,300 ETB', description: 'Authentic Ethiopian food.', image: 'images/food10.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 39, name: 'Traditional Drink 1', category: 'drinks', price: 10.00, priceETB: '550 ETB', description: 'Authentic Ethiopian drink.', image: 'images/drink1.jpg', rating: 5.0, badge: 'new', reviews: 0 },
  { id: 40, name: 'Traditional Drink 2', category: 'drinks', price: 12.00, priceETB: '650 ETB', description: 'Authentic Ethiopian drink.', image: 'images/drink2.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 41, name: 'Traditional Drink 3', category: 'drinks', price: 14.00, priceETB: '800 ETB', description: 'Authentic Ethiopian drink.', image: 'images/drink3.jpg', rating: 5.0, badge: null, reviews: 0 },
  { id: 42, name: 'Traditional Drink 4', category: 'drinks', price: 15.00, priceETB: '850 ETB', description: 'Authentic Ethiopian drink.', image: 'images/drink4.jpg', rating: 5.0, badge: null, reviews: 0 }
];

// ---- TESTIMONIALS DATA ----
const testimonials = [
  {
    text: 'The coffee from Habesha Market is the best I\'ve ever had. Authentic Ethiopian Yirgacheffe that reminds me of home.',
    name: 'Sara M.',
    location: 'Washington, DC',
    initial: 'S'
  },
  {
    text: 'I ordered the Berbere spice blend and it transformed my cooking. The quality is incredible and shipping was fast!',
    name: 'David K.',
    location: 'London, UK',
    initial: 'D'
  },
  {
    text: 'Beautiful Habesha Kemis! The embroidery is stunning and the fit is perfect. Will definitely order again.',
    name: 'Hiwot T.',
    location: 'Toronto, CA',
    initial: 'H'
  }
];

// ============================================
// SECURITY HELPERS
// ============================================

/**
 * Escape a value for safe insertion into HTML.
 * Prevents DOM-based XSS when interpolating dynamic values into innerHTML.
 */
function escapeHtml(value) {
  return String(value).replace(/[&<>"'`]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '`': '&#96;'
  })[char]);
}

// ============================================
// SHOPPING CART
// ============================================

let cart = [];

/**
 * Add a product to the cart by its ID.
 * If the product already exists, increment quantity.
 */
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.product.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ product, quantity: 1 });
  }

  updateCartCount();
  showToast(`${product.name} added to cart!`);
  renderCart();
}

/**
 * Remove a product from the cart entirely.
 */
function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartCount();
  renderCart();
}

/**
 * Update the quantity of a cart item by a given change (+1 or -1).
 * Removes the item if quantity drops to 0 or below.
 */
function updateQuantity(productId, change) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  updateCartCount();
  renderCart();
}

/**
 * Calculate the total price of all items in the cart.
 */
function getCartTotal() {
  return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

/**
 * Get the total number of items in the cart.
 */
function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Update the cart count badge in the navbar.
 */
function updateCartCount() {
  const badge = document.querySelector('.cart-count');
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

/**
 * Render the cart drawer contents.
 */
function renderCart() {
  const cartItemsEl = document.querySelector('.cart-items');
  if (!cartItemsEl) return;

  if (cart.length === 0) {
    // Empty cart state
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <span>Add some authentic Ethiopian products!</span>
        <button class="btn-primary" onclick="closeCart()" style="margin-top: 1rem; padding: 0.5rem 1.5rem; display: inline-block;">Add Product</button>
      </div>
    `;
  } else {
    // Render each cart item
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${escapeHtml(item.product.image)}" alt="${escapeHtml(item.product.name)}" class="cart-item-image">
        <div class="cart-item-details">
          <h4 class="cart-item-name">${escapeHtml(item.product.name)}</h4>
          <p class="cart-item-price">$${item.product.price.toFixed(2)}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQuantity(${item.product.id}, -1)">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.product.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.product.id})" title="Remove item">✕</button>
      </div>
    `).join('');
  }

  // Update total display
  const totalEl = document.querySelector('.cart-total-amount');
  if (totalEl) {
    totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
  }
}

/**
 * Open the cart drawer.
 */
function openCart() {
  const drawer = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.cart-overlay');
  if (drawer) drawer.classList.add('open');
  if (overlay) overlay.classList.add('open');
}

/**
 * Close the cart drawer.
 */
function closeCart() {
  const drawer = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.cart-overlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}

// ============================================
// PRODUCT RENDERING
// ============================================

/**
 * Generate a star rating string from a numeric rating.
 * Returns a string of filled ★ and empty ☆ stars.
 */
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
}

/**
 * Render product cards to the products grid.
 * Optionally filter by category ('all' shows everything).
 */
function renderProducts(category = 'all') {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;

  // Clear existing products
  grid.innerHTML = '';

  // Filter products by category
  const filtered = category === 'all'
    ? products
    : products.filter(p => p.category === category);

  // Create a card for each product
  filtered.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card', 'animate-in');
    card.setAttribute('data-id', product.id);
    card.setAttribute('onclick', `addToCart(${product.id})`);
    card.style.cursor = 'pointer';

    // Build badge HTML if applicable
    let badgeHTML = '';
    if (product.badge) {
      badgeHTML = `<span class="product-badge badge-${escapeHtml(product.badge)}">${escapeHtml(product.badge.toUpperCase())}</span>`;
    }

    card.innerHTML = `
      <div class="product-image-container">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-image" loading="lazy">
        ${badgeHTML}
      </div>
      <div class="product-info">
        <span class="product-category-label">${escapeHtml(product.category)}</span>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="price-row">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <span class="product-price-etb">${escapeHtml(product.priceETB)}</span>
        </div>
        <div class="product-rating">
          <span class="stars">${generateStars(product.rating)}</span>
          <span class="rating-value">${product.rating}</span>
          <span class="review-count">(${product.reviews} reviews)</span>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-observe new cards for scroll animations
  initScrollAnimations();
}

// ============================================
// CATEGORY FILTERING
// ============================================

/**
 * Set up category filter button click handlers.
 */
function initCategoryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));

      // Add active class to clicked button
      btn.classList.add('active');

      // Get category and re-render products
      const category = btn.getAttribute('data-category');
      renderProducts(category);
    });
  });
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

/**
 * Open the search modal.
 */
function openSearch() {
  const modal = document.querySelector('.search-modal');
  if (modal) {
    modal.classList.add('open');
    // Focus the search input after opening
    const input = modal.querySelector('.search-input');
    if (input) {
      setTimeout(() => input.focus(), 100);
    }
  }
}

/**
 * Close the search modal.
 */
function closeSearch() {
  const modal = document.querySelector('.search-modal');
  if (modal) {
    modal.classList.remove('open');
    // Clear search input and results
    const input = modal.querySelector('.search-input');
    const results = modal.querySelector('.search-results');
    if (input) input.value = '';
    if (results) results.innerHTML = '';
  }
}

/**
 * Initialize search input listener and result rendering.
 */
function initSearch() {
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');
  if (!searchInput || !searchResults) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    if (query.length === 0) {
      searchResults.innerHTML = '';
      return;
    }

    // Filter products matching name, category, or description
    const matches = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `
        <div class="search-no-results">
          <p>No products found for "${escapeHtml(e.target.value)}"</p>
        </div>
      `;
      return;
    }

    // Render matching results
    searchResults.innerHTML = matches.map(product => `
      <div class="search-result-item" onclick="handleSearchResultClick('${escapeHtml(product.category)}', ${product.id})">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="search-result-image">
        <div class="search-result-info">
          <h4 class="search-result-name">${escapeHtml(product.name)}</h4>
          <span class="search-result-category">${escapeHtml(product.category)}</span>
        </div>
        <span class="search-result-price">$${product.price.toFixed(2)}</span>
      </div>
    `).join('');
  });
}

/**
 * Handle clicking a search result:
 * close search, scroll to products, filter by category, highlight card.
 */
function handleSearchResultClick(category, productId) {
  closeSearch();

  // Scroll to products section smoothly
  const productsSection = document.getElementById('products');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Activate the matching filter button
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-category') === category) {
      btn.classList.add('active');
    }
  });

  // Re-render products for the category
  renderProducts(category);

  // Highlight the selected product card briefly
  setTimeout(() => {
    const card = document.querySelector(`.product-card[data-id="${productId}"]`);
    if (card) {
      card.classList.add('highlight');
      setTimeout(() => card.classList.remove('highlight'), 2000);
    }
  }, 600);
}

// ============================================
// NAVIGATION
// ============================================

/**
 * Set up mobile hamburger menu toggle.
 */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }
}

/**
 * Set up smooth scrolling for nav links and close mobile nav on click.
 */
function initNavLinks() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const hamburger = document.querySelector('.hamburger');
  const navLinksContainer = document.querySelector('.nav-links');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Close mobile nav if open
      if (hamburger) hamburger.classList.remove('active');
      if (navLinksContainer) navLinksContainer.classList.remove('open');
    });
  });
}

/**
 * Add scroll listener to toggle navbar background on scroll.
 */
function initScrollNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

/**
 * Initialize IntersectionObserver for scroll-triggered animations.
 * Elements with '.animate-in' class get '.visible' on entering viewport.
 */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  // Observe all animate-in elements
  const animateElements = document.querySelectorAll('.animate-in');
  animateElements.forEach(el => observer.observe(el));
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

/**
 * Show a temporary toast notification at the bottom of the screen.
 */
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger show animation after a brief delay
  setTimeout(() => toast.classList.add('show'), 100);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// NEWSLETTER
// ============================================

/**
 * Set up newsletter form submission handler.
 */
function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you for subscribing! 🎉');
    form.reset();
  });
}

// ============================================
// TESTIMONIALS
// ============================================

/**
 * Render testimonials to the testimonials container.
 */
function renderTestimonials() {
  const container = document.querySelector('.testimonials-container');
  if (!container) return;

  container.innerHTML = testimonials.map(t => `
    <div class="testimonial-card animate-in">
      <div class="quote-icon">❝</div>
      <p class="testimonial-text">${escapeHtml(t.text)}</p>
      <div class="testimonial-reviewer">
        <div class="reviewer-avatar">${escapeHtml(t.initial)}</div>
        <div class="reviewer-info">
          <h4 class="reviewer-name">${escapeHtml(t.name)}</h4>
          <span class="reviewer-location">${escapeHtml(t.location)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Render products (default: show all)
  renderProducts();

  // Render testimonials
  renderTestimonials();

  // Initialize AOS animations
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 60 });
  }

  // Initialize cart UI
  updateCartCount();
  renderCart();

  // Cart drawer event listeners
  const cartBtn = document.querySelector('.cart-btn');
  const cartCloseBtn = document.querySelector('.cart-close');
  const cartOverlay = document.querySelector('.cart-overlay');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Search event listeners
  const searchBtn = document.querySelector('.search-btn');
  const searchCloseBtn = document.querySelector('.search-close');
  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  initSearch();

  // Navigation
  initHamburger();
  initNavLinks();
  initScrollNavbar();

  // Category filter buttons
  initCategoryFilters();

  // Newsletter form
  initNewsletter();

  // Scroll animations
  initScrollAnimations();

  // Close search modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeCart();
      closeSignIn();
    }
  });

  // Init Sign In
  initSignIn();
});

// ============================================
// SIGN IN FUNCTIONALITY
// ============================================

function openSignIn() {
  const modal = document.getElementById('signInModal');
  const overlay = document.getElementById('signInOverlay');
  if (modal) modal.classList.add('open');
  if (overlay) overlay.classList.add('open');
}

function closeSignIn() {
  const modal = document.getElementById('signInModal');
  const overlay = document.getElementById('signInOverlay');
  if (modal) modal.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}

function initSignIn() {
  const form = document.getElementById('signInForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signinEmail').value;
    showToast(`Welcome back, ${email}! 🎉 Signed in successfully.`);
    form.reset();
    closeSignIn();
  });
}

// ============================================
// THEME AND LANGUAGE TOGGLES
// ============================================

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');
  if (sunIcon && moonIcon) {
    if (isLight) {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    } else {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    }
  }
}

let currentLang = 'en';

const translations = {
  en: {
    heroTitle1: 'Discover Authentic',
    heroTitle2: 'Ethiopian Treasures',
    heroDesc: 'From the highlands of Ethiopia to your doorstep. Premium coffee, aromatic spices, traditional clothing, and handcrafted goods — all in one place.',
    exploreBtn: 'Explore Products',
    langToggle: 'EN',
    shopByCategory: 'Shop by Category',
    ourProducts: 'Our Products',
    ourStory: 'Our Story',
    testimonials: 'What Our Customers Say',
    stayConnected: 'Stay Connected'
  },
  am: {
    heroTitle1: 'እውነተኛ የኢትዮጵያ',
    heroTitle2: 'ቅርሶችን ያግኙ',
    heroDesc: 'ከኢትዮጵያ ተራሮች እስከ ቤትዎ። ምርጥ ቡና፣ ጥሩ መዓዛ ያላቸው ቅመማ ቅመሞች፣ ባህላዊ አልባሳት እና በእጅ የተሰሩ እቃዎች — ሁሉንም በአንድ ቦታ ያግኙ።',
    exploreBtn: 'ምርቶቹን ያስሱ',
    langToggle: 'አማ',
    shopByCategory: 'በምድብ ይገበያዩ',
    ourProducts: 'ምርቶቻችን',
    ourStory: 'የእኛ ታሪክ',
    testimonials: 'ደንበኞቻችን ምን ይላሉ',
    stayConnected: 'ከእኛ ጋር ይገናኙ'
  }
};

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'am' : 'en';
  localStorage.setItem('lang', currentLang);
  applyTranslations();
}

function applyTranslations() {
  const t = translations[currentLang];
  const langBtn = document.getElementById('langToggle');
  if(langBtn) langBtn.textContent = t.langToggle;
  
  // Hero text updates
  const heroH1 = document.querySelector('.hero-content h1');
  if(heroH1) heroH1.innerHTML = `${t.heroTitle1} <br><span>${t.heroTitle2}</span>`;
  
  const heroDesc = document.querySelector('.hero-content p');
  if(heroDesc) heroDesc.textContent = t.heroDesc;
  
  const exploreBtn = document.querySelector('.hero-content .btn-primary');
  if(exploreBtn) exploreBtn.textContent = t.exploreBtn;

  // Headings updates based on order
  const headingsH2 = document.querySelectorAll('.section-header h2, .about-text h2, .newsletter h2');
  if(headingsH2.length >= 4) {
    headingsH2[0].textContent = t.shopByCategory;
    headingsH2[1].textContent = t.ourProducts;
    headingsH2[2].textContent = t.ourStory;
    headingsH2[3].textContent = t.testimonials;
    if(headingsH2[4]) headingsH2[4].textContent = t.stayConnected;
  }
}

// Check saved preferences on load
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon(true);
  } else {
    document.body.classList.remove('light-mode');
    updateThemeIcon(false);
  }

  // Always start in English — don't auto-apply Amharic
  currentLang = 'en';
  localStorage.removeItem('lang');
  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.textContent = 'EN';
});
