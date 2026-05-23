// ============================================================
// BARKIES N GOODIES — app.js
// ============================================================

// ---- PRODUCT DATA (based on actual BarkiesNGoodies products) ----
const PRODUCTS = [
  {
    id: 1,
    name: "Kangaroo Jerky",
    subtitle: "Hypoallergenic Protein Treat",
    category: "single",
    element: "fire",
    thermal: "warm",
    price: 14.99,
    emoji: "🦘",
    bg: "bg-warm",
    tag: "Bestseller",
    goals: ["allergy", "energy", "joint"],
    desc: "A lean, hypoallergenic air-dried jerky made from 100% premium kangaroo. Perfect for dogs with food sensitivities, packed with essential nutrients including iron and B vitamins.",
    benefits: [
      "Hypoallergenic — ideal for food sensitivities",
      "High in lean protein for muscle health and energy",
      "Naturally rich in iron and B vitamins",
      "Single ingredient, no additives or preservatives",
      "Antibiotic- and hormone-free"
    ]
  },
  {
    id: 2,
    name: "Alligator Fillet Jerky",
    subtitle: "Novel Protein Air-Dried Treat",
    category: "single",
    element: "fire",
    thermal: "warm",
    price: 16.99,
    emoji: "🐊",
    bg: "bg-earth",
    tag: "Novel Protein",
    goals: ["allergy", "energy"],
    desc: "100% natural alligator fillets, air-dried to preserve nutrients. A truly novel protein source perfect for elimination diets and dogs with suspected food allergies.",
    benefits: [
      "Novel protein — ideal for elimination diets",
      "Preserved with low-temperature air-drying",
      "Rich in Vitamin A and essential minerals",
      "Immune support and vitality",
      "No preservatives, additives, or fillers"
    ]
  },
  {
    id: 3,
    name: "Just the Good Treats – Mushroom",
    subtitle: "Air-Dried Functional Treat",
    category: "herbal",
    element: "earth",
    thermal: "neutral",
    price: 12.99,
    emoji: "🍄",
    bg: "bg-green",
    tag: "TCM",
    goals: ["energy", "senior", "digestion"],
    desc: "Single-ingredient air-dried mushroom treats inspired by TCM food therapy. Mushrooms have been used in Traditional Chinese Medicine for millennia to support immune function and Qi.",
    benefits: [
      "Supports immune system and Qi energy",
      "Rich in beta-glucans and antioxidants",
      "Earth element — nourishes the Spleen and Stomach",
      "Low calorie, great training treat",
      "Single ingredient, 100% natural"
    ]
  },
  {
    id: 4,
    name: "Duckie Munch",
    subtitle: "Tear Stain Fighter | Duck Treats",
    category: "herbal",
    element: "metal",
    thermal: "cool",
    price: 13.99,
    emoji: "🦆",
    bg: "bg-blue",
    tag: "TCM",
    goals: ["coat", "allergy"],
    desc: "Air-dried duck treats inspired by TCM to naturally address tear staining. Duck is a cooling protein that supports Liver health, skin, coat, and eye clarity.",
    benefits: [
      "Naturally addresses tear staining",
      "Duck is a cooling protein in TCM",
      "Supports Liver Qi and Blood",
      "Rich in iron and B vitamins",
      "Promotes healthy skin and coat"
    ]
  },
  {
    id: 5,
    name: "Blue Spirulina Powder",
    subtitle: "Superfood for Dogs & Cats",
    category: "supplements",
    element: "water",
    thermal: "cool",
    price: 18.99,
    emoji: "💙",
    bg: "bg-blue",
    tag: "Superfood",
    goals: ["coat", "energy", "digestion"],
    desc: "Premium blue spirulina powder — a nutrient-dense superfood packed with protein, essential amino acids, vitamins, and antioxidants. Simply add to your pet's food daily.",
    benefits: [
      "Rich in phycocyanin, a powerful antioxidant",
      "Supports a vibrant, healthy coat",
      "Boosts immune function",
      "Digestive health support",
      "Safe for dogs and cats"
    ]
  },
  {
    id: 6,
    name: "Asian Herbal Blend – Qi Tonic",
    subtitle: "TCM Herbal Treat | Hong Kong Recipe",
    category: "herbal",
    element: "earth",
    thermal: "warm",
    price: 19.99,
    emoji: "🌿",
    bg: "bg-green",
    tag: "TCM",
    goals: ["energy", "senior", "digestion"],
    desc: "Inspired by Hong Kong's tong sui culture, this blend combines traditional herbs used for centuries to tonify Qi, nourish the Spleen, and support overall vitality.",
    benefits: [
      "Tonifies Qi and overall vitality",
      "Inspired by Hong Kong herbal soup tradition",
      "Nourishes the Spleen and Stomach",
      "Supports digestion and energy",
      "Air-dried, no artificial ingredients"
    ]
  },
  {
    id: 7,
    name: "Venison Jerky",
    subtitle: "Lean Novel Protein Treat",
    category: "single",
    element: "fire",
    thermal: "warm",
    price: 15.99,
    emoji: "🦌",
    bg: "bg-warm",
    tag: null,
    goals: ["allergy", "joint", "energy"],
    desc: "Single-ingredient venison jerky — a warming, lean protein that tonifies Qi and Yang energy. Excellent for hypoallergenic diets and dogs needing a metabolic boost.",
    benefits: [
      "Warming Yang energy protein in TCM",
      "Hypoallergenic novel protein",
      "High in protein, low in fat",
      "Supports Kidney Yang",
      "Single ingredient, air-dried"
    ]
  },
  {
    id: 8,
    name: "Asian Herbal Blend – Blood Nourish",
    subtitle: "TCM Herbal Treat | Yin Support",
    category: "herbal",
    element: "wood",
    thermal: "neutral",
    price: 19.99,
    emoji: "🌸",
    bg: "bg-green",
    tag: "TCM",
    goals: ["coat", "senior", "energy"],
    desc: "A carefully crafted herbal blend to nourish Blood and Yin, inspired by TCM's approach to skin, coat, and organ health. Ideal for dogs with dry coat or signs of Yin deficiency.",
    benefits: [
      "Nourishes Blood and Yin",
      "Supports Liver and Heart organ systems",
      "Beautiful coat and skin",
      "Ideal for senior or dry-coated dogs",
      "Hong Kong-inspired herbal formulation"
    ]
  }
];

// ---- FIVE ELEMENTS DATA ----
const ELEMENTS = {
  wood: {
    char: "木", title: "Wood", color: "#5C7A4E",
    season: "Spring", seasonIcon: "🌱",
    organs: "Liver & Gallbladder",
    emotion: "Anger, frustration, creativity",
    flavor: "Sour",
    imbalance: "Irritability, eye issues, tendon problems, poor coat quality, tear stains",
    foods: ["Chicken liver", "Duck", "Green vegetables", "Goji berries", "Sesame"],
    productTip: "Duckie Munch — supports Liver Qi and Blood"
  },
  fire: {
    char: "火", title: "Fire", color: "#C0522A",
    season: "Summer", seasonIcon: "☀️",
    organs: "Heart & Small Intestine",
    emotion: "Joy, excitement, anxiety",
    flavor: "Bitter",
    imbalance: "Anxiety, restlessness, excessive panting, heart conditions, insomnia",
    foods: ["Lamb", "Venison", "Red berries", "Bitter greens", "Lotus"],
    productTip: "Kangaroo Jerky or Venison Jerky — warming Yang proteins"
  },
  earth: {
    char: "土", title: "Earth", color: "#B89544",
    season: "Late Summer", seasonIcon: "🍂",
    organs: "Spleen & Stomach",
    emotion: "Worry, over-thinking, nurturing",
    flavor: "Sweet",
    imbalance: "Digestive upset, weight issues, muscle weakness, worry-related symptoms",
    foods: ["Beef", "Sweet potato", "Pumpkin", "Mushroom", "Millet"],
    productTip: "Just the Good Treats – Mushroom — nourishes Spleen Qi"
  },
  metal: {
    char: "金", title: "Metal", color: "#7A8B9E",
    season: "Autumn", seasonIcon: "🍁",
    organs: "Lung & Large Intestine",
    emotion: "Grief, letting go, order",
    flavor: "Pungent / Spicy",
    imbalance: "Respiratory issues, dry coat/skin, immune weakness, constipation",
    foods: ["Duck", "White fish", "Pear", "Daikon", "Ginger"],
    productTip: "Duckie Munch — cooling duck supports Lung Yin"
  },
  water: {
    char: "水", title: "Water", color: "#3D6B8A",
    season: "Winter", seasonIcon: "❄️",
    organs: "Kidney & Bladder",
    emotion: "Fear, will-power, wisdom",
    flavor: "Salty",
    imbalance: "Fear-based behaviors, joint stiffness, urinary issues, premature aging",
    foods: ["Pork kidney", "Fish", "Seaweed", "Black sesame", "Blue spirulina"],
    productTip: "Blue Spirulina Powder — nourishes Kidney Jing and Yin"
  }
};

// ---- QUIZ DATA ----
const QUIZ_QUESTIONS = [
  {
    q: "How would you describe your dog's energy level?",
    options: [
      { text: "Always active, eager, sometimes over-excited", el: "fire" },
      { text: "Calm and steady, but can be stubborn", el: "earth" },
      { text: "Easily anxious or timid, low-key", el: "water" },
      { text: "Energetic but gets frustrated easily", el: "wood" },
      { text: "Varies a lot with weather and season", el: "metal" }
    ]
  },
  {
    q: "How is your dog's coat and skin?",
    options: [
      { text: "Dry, dull, or prone to flaking", el: "metal" },
      { text: "Oily or prone to hot spots", el: "fire" },
      { text: "Normal, but occasionally tear staining", el: "wood" },
      { text: "Thin or sparse, aging coat", el: "water" },
      { text: "Generally fine, digestive issues instead", el: "earth" }
    ]
  },
  {
    q: "Which best describes your dog's digestion?",
    options: [
      { text: "Sensitive stomach, food intolerances", el: "earth" },
      { text: "Tends toward loose stools or diarrhea", el: "wood" },
      { text: "Constipation or dry stools", el: "metal" },
      { text: "Voracious appetite, rarely issues", el: "fire" },
      { text: "Slow metabolism, gains weight easily", el: "water" }
    ]
  },
  {
    q: "How does your dog handle stress?",
    options: [
      { text: "Gets aggressive or destructive", el: "wood" },
      { text: "Becomes clingy and anxious", el: "fire" },
      { text: "Withdraws and hides", el: "water" },
      { text: "Loses appetite or vomits", el: "earth" },
      { text: "Obsessive behaviors or pacing", el: "metal" }
    ]
  },
  {
    q: "What season does your dog seem to struggle most?",
    options: [
      { text: "Spring (allergies, irritability)", el: "wood" },
      { text: "Summer (overheating, excess energy)", el: "fire" },
      { text: "Late summer (digestive issues)", el: "earth" },
      { text: "Autumn (respiratory, dry coat)", el: "metal" },
      { text: "Winter (stiffness, low energy)", el: "water" }
    ]
  }
];

// ---- CART STATE ----
let cart = JSON.parse(localStorage.getItem('bng_cart') || '[]');

function saveCart() { localStorage.setItem('bng_cart', JSON.stringify(cart)); }

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cartCount, #cartCountMobile').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) { existing.qty++; }
  else { cart.push({ id: productId, qty: 1 }); }
  saveCart(); updateCartUI();
  // Flash button
  const btn = document.querySelector(`[data-add="${productId}"]`);
  if (btn) {
    btn.textContent = '✓ Added!';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }, 1500);
  }
}

// ---- RENDER PRODUCT CARD ----
function renderProductCard(product, showElement = true) {
  const el = ELEMENTS[product.element];
  const elColor = el ? el.color : '#888';
  return `
    <div class="product-card" onclick="openModal(${product.id})">
      <div class="product-img ${product.bg}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
        ${showElement ? `<span class="product-el-tag" style="background:${elColor}22;color:${elColor};border:1px solid ${elColor}44">${el.char} ${el.title}</span>` : ''}
        <span>${product.emoji}</span>
      </div>
      <div class="product-body">
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.desc}</div>
        <div class="product-benefits">
          ${(product.goals || []).slice(0,3).map(g => `<span class="benefit-tag">${g.charAt(0).toUpperCase()+g.slice(1)}</span>`).join('')}
        </div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="product-add-btn" data-add="${product.id}" onclick="event.stopPropagation();addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

// ---- MODAL ----
function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const el = ELEMENTS[product.element];
  const elColor = el ? el.color : '#888';
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-img ${product.bg}">${product.emoji}</div>
    <p class="modal-element" style="color:${elColor}">${el.char} ${el.title} Element · ${el.season}</p>
    <h2 class="modal-title">${product.name}</h2>
    <p style="font-size:0.82rem;color:#9A8B75;margin-bottom:0.5rem">${product.subtitle}</p>
    <p class="modal-desc">${product.desc}</p>
    <h5 style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:#9A8B75;margin-bottom:0.6rem">Key Benefits</h5>
    <ul class="modal-benefits-list">${product.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
    <div class="modal-footer">
      <span class="modal-price">$${product.price.toFixed(2)}</span>
      <button class="btn btn-primary" onclick="addToCart(${product.id})" data-add="${product.id}">Add to Cart</button>
    </div>`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ---- INIT FEATURED GRID ----
function initFeaturedGrid() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.slice(0, 4);
  grid.innerHTML = featured.map(p => renderProductCard(p)).join('');
}

// ---- INIT SHOP GRID ----
let currentProducts = [...PRODUCTS];

function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  const count = document.getElementById('productCount');
  if (count) count.textContent = `Showing ${currentProducts.length} product${currentProducts.length !== 1 ? 's' : ''}`;
  grid.innerHTML = currentProducts.length
    ? currentProducts.map(p => renderProductCard(p)).join('')
    : '<div style="grid-column:1/-1;text-align:center;padding:4rem;color:#9A8B75"><p style="font-size:1.2rem">No products match your filters</p></div>';
}

function initShopFilters() {
  if (!document.getElementById('shopGrid')) return;
  // Check URL param
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('cat');
  if (catParam) {
    const radio = document.querySelector(`input[name="cat"][value="${catParam}"]`);
    if (radio) radio.checked = true;
  }
  filterProducts();

  document.querySelectorAll('input[name="cat"], input[name="goal"], input[name="elem"]').forEach(el => {
    el.addEventListener('change', filterProducts);
  });
  document.getElementById('sortSelect')?.addEventListener('change', filterProducts);
}

function filterProducts() {
  const cat = document.querySelector('input[name="cat"]:checked')?.value || 'all';
  const goals = Array.from(document.querySelectorAll('input[name="goal"]:checked')).map(e => e.value);
  const elems = Array.from(document.querySelectorAll('input[name="elem"]:checked')).map(e => e.value);
  const sort = document.getElementById('sortSelect')?.value || 'featured';

  let products = [...PRODUCTS];
  if (cat !== 'all') products = products.filter(p => p.category === cat);
  if (goals.length) products = products.filter(p => goals.some(g => (p.goals||[]).includes(g)));
  if (elems.length) products = products.filter(p => elems.includes(p.element));

  if (sort === 'price-asc') products.sort((a,b) => a.price - b.price);
  else if (sort === 'price-desc') products.sort((a,b) => b.price - a.price);
  else if (sort === 'name') products.sort((a,b) => a.name.localeCompare(b.name));

  currentProducts = products;
  renderShopGrid();
}

// ---- FIVE ELEMENTS INTERACTIVE ----
function initFiveElements() {
  const nodes = document.querySelectorAll('.el-node');
  if (!nodes.length) return;

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');
      const key = node.dataset.el;
      showElementDetail(key);
    });
  });
}

function showElementDetail(key) {
  const el = ELEMENTS[key];
  if (!el) return;
  const placeholder = document.querySelector('.el-detail-placeholder');
  const content = document.getElementById('elContent');
  if (placeholder) placeholder.style.display = 'none';
  if (content) content.classList.remove('hidden');

  document.getElementById('elChar').textContent = el.char;
  document.getElementById('elChar').style.color = el.color;
  document.getElementById('elTitle').textContent = el.title + ' Element';
  document.getElementById('elTitle').style.color = el.color;
  document.getElementById('elSeason').textContent = el.seasonIcon + ' ' + el.season;
  document.getElementById('elSeason').style.color = el.color;
  document.getElementById('elOrgans').textContent = el.organs;
  document.getElementById('elEmotion').textContent = el.emotion;
  document.getElementById('elFlavor').textContent = el.flavor;
  document.getElementById('elImbalance').textContent = el.imbalance;

  document.getElementById('elFoods').innerHTML = el.foods.map(f => `<span>${f}</span>`).join('');
  document.getElementById('elProducts').innerHTML = el.productTip
    ? `<p style="font-size:0.78rem;color:#7A6B56">✦ Try: <a href="shop.html?cat=herbal" style="color:${el.color};font-weight:500">${el.productTip}</a></p>`
    : '';

  // Color detail border
  const detail = document.querySelector('.element-detail');
  if (detail) detail.style.borderColor = el.color + '44';
}

// ---- QUIZ ----
let quizAnswers = {};
let quizStep = 0;

function initQuiz() {
  const wrapper = document.getElementById('quizQuestions');
  if (!wrapper) return;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const wrapper = document.getElementById('quizQuestions');
  const bar = document.getElementById('quizBar');
  if (!wrapper) return;

  if (quizStep >= QUIZ_QUESTIONS.length) { showQuizResult(); return; }

  const q = QUIZ_QUESTIONS[quizStep];
  bar.style.width = `${(quizStep / QUIZ_QUESTIONS.length) * 100}%`;

  wrapper.innerHTML = `
    <div class="quiz-q-num">Question ${quizStep + 1} of ${QUIZ_QUESTIONS.length}</div>
    <div class="quiz-q-text">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((o, i) => `
        <button class="quiz-option" onclick="quizAnswer('${o.el}')">
          ${o.text}
        </button>`).join('')}
    </div>
  `;
}

function quizAnswer(element) {
  quizAnswers[element] = (quizAnswers[element] || 0) + 1;
  quizStep++;
  renderQuizQuestion();
}

function showQuizResult() {
  const wrapper = document.getElementById('quizQuestions');
  const result = document.getElementById('quizResult');
  const bar = document.getElementById('quizBar');
  if (!wrapper || !result) return;

  bar.style.width = '100%';
  wrapper.style.display = 'none';
  result.classList.remove('hidden');

  // Find dominant element
  let dominant = Object.entries(quizAnswers).sort((a,b) => b[1]-a[1])[0]?.[0] || 'earth';
  const el = ELEMENTS[dominant];

  // Find matching products
  const recs = PRODUCTS.filter(p => p.element === dominant).slice(0, 3);

  result.innerHTML = `
    <div class="quiz-result-el" style="color:${el.color}">${el.char}</div>
    <h3>Your pup is a <span style="color:${el.color}">${el.title}</span> type</h3>
    <p style="margin-bottom:1rem">Season: ${el.seasonIcon} ${el.season} · Organs: ${el.organs}</p>
    <p>${el.imbalance ? `Watch for: ${el.imbalance}` : ''}</p>
    <h5 style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:rgba(255,255,255,0.4);margin:1.5rem 0 0.8rem">Recommended Treats</h5>
    <div class="quiz-result-products">
      ${recs.map(p => `<span style="background:${el.color}33;border:1px solid ${el.color}55">${p.emoji} ${p.name}</span>`).join('')}
    </div>
    <a href="shop.html?elem=${dominant}" class="btn btn-primary">Shop for ${el.title} Types</a>
    <br><br>
    <button onclick="resetQuiz()" style="background:none;border:none;color:rgba(255,255,255,0.4);font-size:0.78rem;cursor:pointer;font-family:'Jost',sans-serif">Retake quiz ↺</button>
  `;
}

function resetQuiz() {
  quizAnswers = {}; quizStep = 0;
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizQuestions').style.display = 'block';
  document.getElementById('quizBar').style.width = '0%';
  renderQuizQuestion();
}

// ---- CART PAGE ----
function initCartPage() {
  const layout = document.getElementById('cartLayout');
  if (!layout) return;
  renderCart();
}

function renderCart() {
  const layout = document.getElementById('cartLayout');
  if (!layout) return;
  if (cart.length === 0) {
    layout.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p style="color:#7A6B56;margin-bottom:2rem">Discover our TCM-inspired collection for your pup.</p>
        <a href="shop.html" class="btn btn-primary">Shop Now</a>
      </div>`;
    return;
  }
  const subtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find(pr => pr.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const shipping = subtotal > 75 ? 0 : 9.99;
  const total = subtotal + shipping;

  layout.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => {
        const p = PRODUCTS.find(pr => pr.id === item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-img ${p.bg}">${p.emoji}</div>
            <div>
              <div class="cart-item-name">${p.name}</div>
              <div class="cart-item-price">$${p.price.toFixed(2)} each</div>
              <div class="cart-qty">
                <button class="qty-btn" onclick="updateQty(${p.id}, -1)">−</button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${p.id}, 1)">+</button>
              </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${p.id})">✕</button>
          </div>`;
      }).join('')}
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free 🎉' : '$'+shipping.toFixed(2)}</span></div>
      ${subtotal < 75 && subtotal > 0 ? `<p style="font-size:0.75rem;color:#9A8B75;margin-bottom:0.8rem">Add $${(75-subtotal).toFixed(2)} more for free shipping</p>` : ''}
      <div class="summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <button class="btn btn-primary btn-full" style="margin-top:1.5rem" onclick="checkout()">Proceed to Checkout</button>
      <a href="shop.html" style="display:block;text-align:center;font-size:0.78rem;color:#9A8B75;margin-top:1rem">← Continue Shopping</a>
    </div>`;
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI(); renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartUI(); renderCart();
}

function checkout() {
  alert('Checkout coming soon! For now, please contact us at @barkiesngoodies on Instagram to place your order.');
}

// ---- FAQ ----
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  });
}

// ---- NEWSLETTER ----
function initNewsletter() {
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    e.target.innerHTML = '<p style="color:var(--sage);font-family:\'Cormorant Garamond\',serif;font-style:italic">🐾 Thank you for joining the pack!</p>';
  });
}

// ---- CONTACT FORM ----
function initContactForm() {
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.remove('hidden');
    e.target.querySelector('button[type="submit"]').style.display = 'none';
  });
}

// ---- MOBILE MENU ----
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('open'));
}

// ---- HEADER SCROLL ----
function initHeaderScroll() {
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ---- BOOTSTRAP ----
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  initHeaderScroll();
  initMobileMenu();
  initFeaturedGrid();
  initShopFilters();
  initFiveElements();
  initQuiz();
  initCartPage();
  initFAQ();
  initNewsletter();
  initContactForm();

  // Modal close
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
});
