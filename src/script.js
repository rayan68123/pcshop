// Products Data
const products = [
  {
    id: 1,
    name: "Starter Pack : PC Banger + AOC 24\" / 180Hz / FHD / Fast IPS",
    image: "https://ext.same-assets.com/2609135425/820049414.png",
    specs: ["NVIDIA GeForce RTX 5060 8GB", "Intel Core i5 12400F", "MSI Pro B760M-P DDR4", "MSI MAG CoreLiquid A13 240"],
    priceOld: 1178.75,
    price: 1158.58,
    badge: "Promo",
    category: "pc-gamer"
  },
  {
    id: 2,
    name: "AOC Porsche 49\" / 240Hz / DQHD / QD-OLED / Incurvé - Écran PC",
    image: "https://ext.same-assets.com/2609135425/3817344930.png",
    specs: ["49 pouces", "5120x1440 DQHD (2K)", "240Hz", "QD-OLED"],
    priceOld: 1397.55,
    price: 805.65,
    badge: "Promo",
    category: "ecran"
  },
  {
    id: 3,
    name: "PC Rubis GeForce RTX 5060 Ti 16GB Powered by MSI",
    image: "https://ext.same-assets.com/2609135425/416480637.png",
    specs: ["MSI GeForce RTX 5060 Ti 16GB Shadow", "Intel Core i5 14400F", "32GB DDR5", "SSD 1To M.2"],
    priceOld: null,
    price: 1713.15,
    badge: "New",
    category: "pc-gamer"
  },
  {
    id: 4,
    name: "PC Fuego GEFORCE RTX 5070",
    image: "https://ext.same-assets.com/2609135425/416480637.png",
    specs: ["NVIDIA GeForce RTX 5070 12GB", "AMD Ryzen 5 7500X3D", "SSD 1To M.2", "FlowUP H600 Aquavision"],
    priceOld: null,
    price: 1733.33,
    badge: "New",
    category: "pc-gamer"
  },
  {
    id: 5,
    name: "MSI Katana 15\" / RTX 5070 / I7 14650HX / 16GB DDR5 / 144Hz",
    image: "https://ext.same-assets.com/2609135425/2040333362.png",
    specs: ["Intel Core i7 14650HX", "NVIDIA GeForce RTX 5070 Laptop GPU", "16Go DDR5 5600 MHz", "512GB PCIe 4.0 SSD"],
    priceOld: 2015.65,
    price: 1511.50,
    badge: "Promo",
    category: "pc-portable"
  },
  {
    id: 6,
    name: "COOLER MASTER 34\" / 180Hz / WQHD / VA / Incurvé - Écran PC",
    image: "https://ext.same-assets.com/2609135425/2740727237.png",
    specs: ["34 pouces", "3440x1440 WQHD (2K)", "180Hz", "VA"],
    priceOld: 503.15,
    price: 331.75,
    badge: "Promo",
    category: "ecran"
  }
];

const peripherals = [
  {
    id: 7,
    name: "AOC 27\" / 180Hz / FHD / Fast IPS / Plat - Écran PC",
    image: "https://ext.same-assets.com/2609135425/2740727237.png",
    specs: ["27 pouces", "1920x1080 FHD", "180Hz", "Fast IPS"],
    description: "Un écran polyvalent pour le gaming et le travail quotidien. Design plat et couleurs éclatantes.",
    priceOld: 130.08,
    price: 110.81,
    badge: null,
    category: "ecran"
  },
  {
    id: 8,
    name: "AOC 25\" / 180Hz / FHD / Fast IPS / Flat - Écran PC",
    image: "https://ext.same-assets.com/2609135425/2040333362.png",
    specs: ["24.5 pouces", "1920x1080 FHD", "180Hz", "Fast IPS"],
    description: "Compact et performant, cet écran est idéal pour les petites configurations ou les setups multi-écrans. Qualité d'image Full HD.",
    priceOld: 99.90,
    price: 90.65,
    badge: null,
    category: "ecran"
  },
  {
    id: 9,
    name: "AOC 27\" / 240Hz / QHD / Fast IPS / Plat - Écran PC",
    image: "https://ext.same-assets.com/2609135425/1103219064.png",
    specs: ["27 pouces", "2560x1440 QHD (2K)", "240Hz, 260Hz (OC)", "Fast IPS"],
    description: "Passez à la vitesse supérieure avec cet écran QHD 240Hz. Des images nettes et ultra-fluides pour un avantage compétitif en gaming.",
    priceOld: null,
    price: 227.88,
    badge: null,
    category: "ecran"
  },
  {
    id: 10,
    name: "Cooler Master MK770 Gris Spatial - Clavier Gaming",
    image: "https://ext.same-assets.com/2609135425/1103219064.png",
    specs: ["Clavier Gaming Sans fil", "Jeux/Gaming E-sport", "Mécanique", "RGB"],
    description: "Un clavier mécanique sans fil au design élégant et rétro-éclairage RGB personnalisable. Confort et précision pour des sessions de jeu prolongées.",
    priceOld: 99.83,
    price: 89.75,
    badge: null,
    category: "peripherique"
  },
  {
    id: 11,
    name: "MSI VERSA PRO W + Mouse Dock P",
    image: "https://ext.same-assets.com/2609135425/1103219064.png",
    specs: ["Souris Gaming Sans fil", "Jeux/Gaming E-sport", "2.4 GHz Wireless", "26000 dpi"],
    description: "Souris gamer ultra-précise et sans fil avec station de charge. Ergonomie avancée et capteur haute performance pour dominer chaque partie.",
    priceOld: 99.83,
    price: 93.78,
    badge: null,
    category: "peripherique"
  },
  {
    id: 12,
    name: "GIGABYTE 24\" / 200Hz / FHD / SS IPS / Flat - Écran PC",
    image: "https://ext.same-assets.com/2609135425/2740727237.png",
    specs: ["24.5 pouces", "1920x1080 FHD", "200Hz", "Super Speed IPS"],
    description: "Un écran rapide et fluide pour une expérience de jeu compétitive. Idéal pour les jeux qui nécessitent une réactivité maximale.",
    priceOld: null,
    price: 99.22,
    badge: null,
    category: "ecran"
  }
];

// Cart State
let cart = [];
let promoApplied = false;

// Format price
function formatPrice(price) {
  return price.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

// Render products
function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  const peripheralsGrid = document.getElementById('peripheralsGrid');

  if (productsGrid) {
    productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
  }

  if (peripheralsGrid) {
    peripheralsGrid.innerHTML = peripherals.map(product => createProductCard(product)).join('');
  }
}

function createProductCard(product) {
  return `
    <a href="#" class="product-card" onclick="event.preventDefault(); showProductDetail(${product.id});" data-aos="fade-up">
      ${product.badge ? `<span class="product-badge ${product.badge === 'Promo' ? 'promo' : ''}">${product.badge === 'New' ? 'Nouveau' : product.badge}</span>` : ''}
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <div class="product-specs">
          ${product.specs.map(spec => `<span>${spec}</span>`).join('')}
        </div>
        <div class="product-prices">
          ${product.priceOld ? `<span class="price-old">${formatPrice(product.priceOld)}</span>` : ''}
          <span class="price-current">${formatPrice(product.price)}</span>
        </div>
      </div>
    </a>
  `;
}

// Cart functions
function addToCart(productId) {
  const product = [...products, ...peripherals].find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  openCart();

  // Show add animation
  const btn = event.target.closest('.btn-add-cart');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> Ajouté !';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Ajouter au panier';
      btn.style.background = '';
    }, 1500);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
  updateCheckoutSummary();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  updateCart();
  updateCheckoutSummary();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <p>Votre panier est vide</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.name}</h4>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
          <div class="cart-item-quantity">
            <button onclick="updateQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="btn-remove-item" onclick="removeFromCart(${item.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
  }

  cartTotal.textContent = formatPrice(totalPrice);
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

// Page navigation
function showPage(page) {
  document.getElementById('homePage').style.display = 'none';
  document.getElementById('checkoutPage').style.display = 'none';
  document.getElementById('confirmationPage').style.display = 'none';
  document.getElementById('categoryPage').style.display = 'none';
  document.getElementById('accountPage').style.display = 'none';
  document.getElementById('productDetailPage').style.display = 'none';

  if (document.getElementById(page + 'Page')) {
    document.getElementById(page + 'Page').style.display = 'block';
  } else {
    document.getElementById('homePage').style.display = 'block'; // Fallback to home
  }
  
  window.scrollTo(0, 0);

  if (page === 'checkout') {
    updateCheckoutSummary();
  }
}

function showCategory(category) {
  showPage('category');
  const categoryGrid = document.getElementById('categoryGrid');
  const categoryTitle = document.getElementById('categoryTitle');
  
  const allProducts = [...products, ...peripherals];
  const categoryProducts = allProducts.filter(p => p.category === category);
  
  const categoryNames = {
    'pc-gamer': 'PC Gamer',
    'pc-portable': 'PC Portables',
    'ecran': 'Écrans',
    'peripherique': 'Périphériques'
  };

  categoryTitle.textContent = categoryNames[category] || 'Catégorie';
  
  if (categoryProducts.length > 0) {
    categoryGrid.innerHTML = categoryProducts.map(product => createProductCard(product)).join('');
  } else {
    categoryGrid.innerHTML = '<p>Aucun produit dans cette catégorie pour le moment.</p>';
  }
}

function scrollToCustomPC() {
    showPage('home');
    setTimeout(() => {
        document.getElementById('customPcSection').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function showProductDetail(productId) {
    const product = [...products, ...peripherals].find(p => p.id === productId);
    if (!product) return;

    const detailContent = document.getElementById('productDetailContent');
    detailContent.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <h1><b>${product.name}</b></h1>
            <p class="product-detail-price">${formatPrice(product.price)}</p>
            ${product.specs ? `
            <ul class="product-detail-specs">
                ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
            ` : ''}
            ${product.description ? `<p class="product-detail-description">${product.description}</p>` : `<p class="product-detail-description">Découvrez les performances exceptionnelles de ce produit. Idéal pour le gaming et les tâches intensives.</p>`}
            <div class="product-detail-actions">
                <button class="btn-primary" onclick="addToCart(${product.id}); showNotification('Produit ajouté au panier !');">
                    <i class="fas fa-shopping-cart"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `;
    showPage('productDetail');
}

function goToCheckout() {
  if (cart.length === 0) {
    showNotification('Votre panier est vide !', 'error');
    return;
  }
  closeCart();
  showPage('checkout');
}

function updateCheckoutSummary() {
  const summaryItems = document.getElementById('summaryItems');
  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryTotal = document.getElementById('summaryTotal');
  const finalTotal = document.getElementById('finalTotal');
  const discountLine = document.getElementById('discountLine');
  const discountAmount = document.getElementById('discountAmount');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (summaryItems) {
    summaryItems.innerHTML = cart.map(item => `
      <div class="summary-item">
        <div class="summary-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="summary-item-info">
          <p class="summary-item-title">${item.name}</p>
          <p class="summary-item-qty">Qté: ${item.quantity}</p>
        </div>
        <span class="summary-item-price">${formatPrice(item.price * item.quantity)}</span>
      </div>
    `).join('');
  }

  if (summarySubtotal) {
    summarySubtotal.textContent = formatPrice(subtotal);
  }

  let total = subtotal;

  if (promoApplied) {
    discountLine.style.display = 'flex';
    discountAmount.textContent = '-' + formatPrice(subtotal);
    total = 0;
  } else {
    discountLine.style.display = 'none';
  }

  if (summaryTotal) {
    summaryTotal.textContent = formatPrice(total);
  }

  if (finalTotal) {
    finalTotal.textContent = formatPrice(total);
  }
}

function applyPromo() {
  const promoInput = document.getElementById('promoCode');
  const code = promoInput.value.trim().toUpperCase();

  if (code === 'GRATUIT') {
    promoApplied = true;
    promoInput.style.borderColor = '#22c55e';
    promoInput.disabled = true;
    document.querySelector('.btn-apply').textContent = 'Appliqué !';
    document.querySelector('.btn-apply').style.background = '#22c55e';
    updateCheckoutSummary();
    showNotification('Code promo appliqué ! 100% de réduction sur votre commande.');
  } else if (code === '') {
    showNotification('Veuillez entrer un code promo.', 'error');
  } else {
    showNotification('Code promo invalide.', 'error');
    promoInput.style.borderColor = '#ef4444';
  }
}

// Hébergement statique (ex. GitHub Pages) : tout est stocké dans le navigateur (localStorage).

function processOrder(event) {
  event.preventDefault();

  const orderNumber = 'PC-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  const orderDate = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const total = promoApplied ? 0 : cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const items = cart.map(item => ({ id: item.id, name: item.name, image: item.image, price: item.price, quantity: item.quantity }));

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
  const userEmail = loggedInUser ? loggedInUser.email : (document.getElementById('email') && document.getElementById('email').value) || null;

  const orderData = { userEmail, orderNumber, orderDate, total, items };

  const savedOrders = JSON.parse(localStorage.getItem('ordersHistory')) || [];
  savedOrders.push({ ...orderData, orderDateFull: new Date().toISOString() });
  localStorage.setItem('ordersHistory', JSON.stringify(savedOrders));

  document.getElementById('orderNumber').textContent = orderNumber;
  document.getElementById('orderDate').textContent = orderDate;
  document.getElementById('orderAmount').textContent = formatPrice(total);

  const orderItemsSummary = document.getElementById('orderItemsSummary');
  orderItemsSummary.innerHTML = cart.map(item => `
    <div class="summary-item">
      <div class="summary-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="summary-item-info">
        <p class="summary-item-title">${item.name}</p>
        <p class="summary-item-qty">Qté: ${item.quantity}</p>
      </div>
      <span class="summary-item-price">${formatPrice(item.price * item.quantity)}</span>
    </div>
  `).join('');

  showPage('confirmation');
  cart = [];
  promoApplied = false;
  updateCart();
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  renderProducts();
  updateCart();

  // Close mobile menu when clicking on links
  document.querySelectorAll('.mobile-menu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.remove('active');
    });
  });
});

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.openCart = openCart;
window.closeCart = closeCart;
window.toggleMobileMenu = toggleMobileMenu;
window.showPage = showPage;
window.goToCheckout = goToCheckout;
window.applyPromo = applyPromo;
window.processOrder = processOrder;
window.showCategory = showCategory;
window.scrollToCustomPC = scrollToCustomPC;

// Auth functions
function openAuthModal() {
    document.getElementById('authModalOverlay').style.display = 'flex';
}

function closeAuthModal() {
    document.getElementById('authModalOverlay').style.display = 'none';
}

function showLogin() {
    document.getElementById('loginContainer').style.display = 'block';
    document.getElementById('signupContainer').style.display = 'none';
}

function showSignup() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('signupContainer').style.display = 'block';
}

function signupUser(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(user => user.email === email)) {
        showNotification('Cet email est déjà utilisé.', 'error');
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    showNotification('Inscription réussie ! Vous pouvez maintenant vous connecter.');
    showLogin();
}

function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        showNotification(`Bienvenue, ${user.name} !`);
        closeAuthModal();
        updateLoginStatus();
    } else {
        showNotification('Email ou mot de passe incorrect.', 'error');
    }
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
    showNotification('Vous avez été déconnecté.');
    updateLoginStatus();
    showPage('home');
}

function updateLoginStatus() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const loginButton = document.querySelector('.btn-login');
    const mobileLoginButton = document.querySelector('.btn-login-mobile');

    if (loggedInUser) {
        const firstName = loggedInUser.name.split(' ')[0];
        loginButton.textContent = `Bonjour, ${firstName}`;
        mobileLoginButton.textContent = `Bonjour, ${firstName}`;
    } else {
        loginButton.textContent = 'Se connecter';
        mobileLoginButton.textContent = 'Se connecter';
    }
}

function handleLoginButtonClick(event) {
    event.preventDefault();
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        showPage('account');
        loadAccountInfo();
    } else {
        openAuthModal();
    }
}

function loadAccountInfo() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (loggedInUser) {
        document.getElementById('accountName').value = loggedInUser.name;
        document.getElementById('accountEmail').value = loggedInUser.email;
    }
}

function showAccountTab(tabName, ev) {
    document.querySelectorAll('.account-tab').forEach(tab => tab.style.display = 'none');
    document.querySelectorAll('.account-nav-link').forEach(link => link.classList.remove('active'));
    if (ev && ev.currentTarget) ev.currentTarget.classList.add('active');
    document.getElementById(tabName + 'Tab').style.display = 'block';
    if (tabName === 'orders') loadOrderHistory();
}

function loadOrderHistory() {
    const container = document.getElementById('orderHistoryContainer');
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    const email = user ? user.email : null;

    const saved = JSON.parse(localStorage.getItem('ordersHistory')) || [];
    const filtered = email ? saved.filter(o => o.userEmail === email) : saved;
    const orders = filtered.reverse();

    if (!orders.length) {
        container.innerHTML = '<p>Aucune commande pour le moment.</p>';
        return;
    }
    container.innerHTML = orders.map(o => `
        <div class="order-history-card">
            <div class="order-history-header">
                <strong>Commande ${o.orderNumber}</strong>
                <span>${o.orderDate}</span>
            </div>
            <div class="order-history-total">Total : ${formatPrice(Number(o.total))}</div>
            <ul class="order-history-items">
                ${(Array.isArray(o.items) ? o.items : []).map(i => `<li>${i.name} x ${i.quantity}</li>`).join('')}
            </ul>
        </div>
    `).join('');
}


// Update login status on page load
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
    });
    updateLoginStatus();
    document.querySelector('.btn-login').addEventListener('click', handleLoginButtonClick);
    document.querySelector('.btn-login-mobile').addEventListener('click', handleLoginButtonClick);
});

// Make auth functions globally available
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.showLogin = showLogin;
window.showSignup = showSignup;
window.signupUser = signupUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
window.showProductDetail = showProductDetail;

// Notification function
function showNotification(message, type = 'success') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <p>${message}</p>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}
