// script.js - client-side rendering, filters, cart, and SEO JSON-LD injection

/* -----------------------
  24 sample products (update images in images/ folder)
  image files expected: images/pep-001.jpg ... images/pep-024.jpg
-------------------------*/
const PRODUCTS = [
  { id: 'pep-001', title: 'Peptide Boost 10mg', subtitle: 'Purity 99% — Skin & Recovery', price: 49.00, image: 'images/pep-001.jpg', purpose: ['skin','recovery'], strength: '10mg', form: 'topical', badges: ['Bestseller'] },
  { id: 'pep-002', title: 'Collagen Builder 5mg', subtitle: 'For healthy skin & joints', price: 39.00, image: 'images/pep-002.jpg', purpose: ['skin','joints'], strength: '5mg', form: 'powder', badges: ['New'] },
  { id: 'pep-003', title: 'Recovary Plus 565mg', subtitle: 'Fast recovery blend', price: 69.00, image: 'images/pep-003.jpg', purpose: ['recovery','performance'], strength: '565mg', form: 'vial' },
  { id: 'pep-004', title: 'Advanced Night Repair Eye 500mg', subtitle: 'Nighttime peptide treatment', price: 44.00, image: 'images/pep-004.jpg', purpose: ['skin','repair'], strength: '500mg', form: 'topical', badges: ['Limited'] },
  { id: 'pep-005', title: 'MetaboLean 6mg', subtitle: 'Metabolism-support peptide', price: 54.00, image: 'images/pep-005.jpg', purpose: ['metabolism'], strength: '6mg', form: 'powder' },
  { id: 'pep-006', title: 'HydraLift 12mg', subtitle: 'Hydration & tone', price: 59.00, image: 'images/pep-006.jpg', purpose: ['skin'], strength: '12mg', form: 'topical' },
  { id: 'pep-007', title: 'FocusPep 630mg', subtitle: 'Cognitive support', price: 29.00, image: 'images/pep-007.jpg', purpose: ['cognitive'], strength: '630mg', form: 'powder', badges: ['Staff Pick'] },
  { id: 'pep-008', title: 'Youth Restore 500mg', subtitle: 'Advanced peptide complex', price: 79.00, image: 'images/pep-008.jpg', purpose: ['anti-age','skin'], strength: '500mg', form: 'vial', badges: ['Premium'] },
  { id: 'pep-009', title: 'FlexiJoint 7mg', subtitle: 'Joint comfort blend', price: 46.00, image: 'images/pep-009.jpg', purpose: ['joints'], strength: '7mg', form: 'powder' },
  { id: 'pep-010', title: 'SleepEase 3mg  30 Capsules', subtitle: 'Night calm peptide', price: 34.00, image: 'images/pep-010.jpg', purpose: ['sleep'], strength: '3mg', form: 'topical' },
  { id: 'pep-011', title: 'CardioGuard 500mg 60 Capsules', subtitle: 'Cardio support', price: 64.00, image: 'images/pep-011.jpg', purpose: ['cardio'], strength: '500mg', form: 'vial' },
  { id: 'pep-012', title: 'LeanBulk 18mg', subtitle: 'Performance peptide', price: 84.00, image: 'images/pep-012.jpg', purpose: ['performance'], strength: '18mg', form: 'vial', badges: ['Bestseller'] },
  { id: 'pep-013', title: 'ImmunoPept 6mg', subtitle: 'Immune-support complex', price: 52.00, image: 'images/pep-013.jpg', purpose: ['immune'], strength: '6mg', form: 'powder' },
  { id: 'pep-014', title: 'BrightSkin NETWT .5 fl.oz./15 ml', subtitle: 'Tone & clarity', price: 61.00, image: 'images/pep-014.jpg', purpose: ['skin'], strength: '15ml', form: 'topical' },
  { id: 'pep-015', title: 'GutRestore net wt. 225g', subtitle: 'Gut-support peptide', price: 41.00, image: 'images/pep-015.jpg', purpose: ['gut'], strength: '225g', form: 'powder' },
  { id: 'pep-016', title: 'EnergyPulse 7mg', subtitle: 'Daytime energy boost', price: 49.00, image: 'images/pep-016.jpg', purpose: ['energy'], strength: '7mg', form: 'vial' },
  { id: 'pep-017', title: 'Tofacitinib Extended 11mg', subtitle: 'Firming complex', price: 68.00, image: 'images/pep-017.jpg', purpose: ['skin'], strength: '11mg', form: 'topical' },
  { id: 'pep-018', title: 'NeuroClear 2mg 30 Tablets', subtitle: 'Focus micro-dose', price: 27.00, image: 'images/pep-018.jpg', purpose: ['cognitive'], strength: '2mg', form: 'powder' },
  { id: 'pep-019', title: 'DetoxPure 8mg', subtitle: 'Detox blend', price: 57.00, image: 'images/pep-019.jpg', purpose: ['detox'], strength: '8mg', form: 'powder' },
  { id: 'pep-020', title: 'CalmCore 4mg', subtitle: 'Stress support', price: 33.00, image: 'images/pep-020.jpg', purpose: ['stress'], strength: '4mg', form: 'topical' },
  { id: 'pep-021', title: 'BrightEyes 1.5mg', subtitle: 'Delicate eye peptide', price: 24.00, image: 'images/pep-021.jpg', purpose: ['skin','eyes'], strength: '1.5mg', form: 'topical' },
  { id: 'pep-022', title: 'HormoneBalance 6mg', subtitle: 'Endocrine support', price: 72.00, image: 'images/pep-022.jpg', purpose: ['hormone'], strength: '6mg', form: 'vial' },
  { id: 'pep-023', title: 'VitalSkin Duo 14mg', subtitle: 'Dual-phase skin system', price: 88.00, image: 'images/pep-023.jpg', purpose: ['skin'], strength: '14mg', form: 'set', badges: ['Premium'] },
  { id: 'pep-024', title: 'PeakRecover 22mg', subtitle: 'Pro athlete recovery', price: 99.00, image: 'images/pep-024.jpg', purpose: ['performance','recovery'], strength: '22mg', form: 'vial', badges: ['Premium'] },
];

// DOM refs
const grid = document.getElementById('grid');
const productCount = document.getElementById('productCount');
const purposeFilter = document.getElementById('purposeFilter');
const strengthFilter = document.getElementById('strengthFilter');
const formFilter = document.getElementById('formFilter');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartEl = document.getElementById('cart');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const cartClose = document.getElementById('cartClose');
const cartCloseBtn = document.getElementById('cartClose') || null;
const yearSpan = document.getElementById('year');

let CART = [];
let filtered = PRODUCTS.slice();
let currentPage = 1;
const perPage = 24; // all products on page (client side paging if needed)

// Utilities
function uniq(arr){ return [...new Set(arr.flat())]; }
function currency(v){ return '$' + v.toFixed(2); }

// Populate filter selects dynamically
function populateFilters(){
  const purposes = uniq(PRODUCTS.map(p=>p.purpose));
  const strengths = uniq(PRODUCTS.map(p=>p.strength));
  const forms = uniq(PRODUCTS.map(p=>p.form));
  purposes.sort(); strengths.sort((a,b)=> parseFloat(a)||0 - parseFloat(b)||0); forms.sort();

  // purpose
  purposes.forEach(p=>{
    const opt=document.createElement('option'); opt.value=p; opt.textContent=p.charAt(0).toUpperCase()+p.slice(1);
    purposeFilter.appendChild(opt);
  });
  strengths.forEach(s=>{
    const opt=document.createElement('option'); opt.value=s; opt.textContent=s; strengthFilter.appendChild(opt);
  });
  forms.forEach(f=>{
    const opt=document.createElement('option'); opt.value=f; opt.textContent=f.charAt(0).toUpperCase()+f.slice(1); formFilter.appendChild(opt);
  });
}

// Render grid
function renderGrid(list){
  grid.innerHTML = '';
  productCount.textContent = `Showing ${list.length} products`;

  if(list.length === 0){
    grid.innerHTML = '<div class="muted">No products match those filters.</div>';
    return;
  }

  list.forEach(p=>{
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.subtitle}</p>
        <div class="meta">
          <div class="price">${currency(p.price)}</div>
          <div>
            <button class="btn view" data-id="${p.id}">View</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(el);
  });

  // attach view handlers
  document.querySelectorAll('.view').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.id;
      openModal(PRODUCTS.find(x=>x.id===id));
    });
  });
}

// Filtering logic
function applyFilters(){
  const purpose = purposeFilter.value;
  const strength = strengthFilter.value;
  const form = formFilter.value;
  const q = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;

  filtered = PRODUCTS.filter(p=>{
    if(purpose !== 'all' && !p.purpose.includes(purpose)) return false;
    if(strength !== 'all' && p.strength !== strength) return false;
    if(form !== 'all' && p.form !== form) return false;
    if(q){
      const hay = (p.title+' '+p.subtitle+' '+p.purpose.join(' ')+' '+p.description || '').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });

  // sort
  if(sort === 'price_asc') filtered.sort((a,b)=>a.price-b.price);
  else if(sort === 'price_desc') filtered.sort((a,b)=>b.price-a.price);
  // else keep default (sample order/popular)

  renderGrid(filtered.slice(0, perPage * currentPage));
  injectJsonLd(); // refresh JSON-LD for SEO on client
}

// Modal
function openModal(product){
  modal.setAttribute('aria-hidden','false');
  modal.style.display = 'flex';
  modalContent.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:1rem">
      <div style="flex:1 1 320px;min-width:260px">
        <img src="${product.image}" alt="${product.title}" style="width:100%;height:auto;border-radius:8px" />
      </div>
      <div style="flex:1 1 320px;min-width:240px">
        <h2>${product.title}</h2>
        <p style="color:#6b7280">${product.subtitle}</p>
        <p style="margin-top:0.6rem">${product.description || ''}</p>
        <dl style="margin-top:0.6rem;color:#6b7280;font-size:0.9rem">
          <div><strong>Purpose:</strong> ${product.purpose.join(', ')}</div>
          <div><strong>Strength:</strong> ${product.strength}</div>
          <div><strong>Form:</strong> ${product.form}</div>
        </dl>
        <div style="margin-top:1rem;display:flex;gap:0.5rem;align-items:center">
          <div style="font-weight:700;font-size:1.25rem">${currency(product.price)}</div>
          <button class="btn addCart" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    </div>
  `;

  // add to cart handler
  modal.querySelectorAll('.addCart').forEach(b=>{
    b.addEventListener('click', e=>{
      addToCart(product.id);
      closeModal();
    });
  });
}

function closeModal(){ modal.setAttribute('aria-hidden','true'); modal.style.display='none'; modalContent.innerHTML=''; }
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });

// Cart logic
function persistCart(){ localStorage.setItem('peptilux_cart', JSON.stringify(CART)); }
function loadCart(){ const raw = localStorage.getItem('peptilux_cart'); CART = raw ? JSON.parse(raw) : []; updateCartUI(); }

function addToCart(id){
  const prod = PRODUCTS.find(p=>p.id===id);
  if(!prod) return;
  const found = CART.find(i=>i.id===id);
  if(found){ found.qty += 1; } else { CART.push({ id:prod.id, title:prod.title, price:prod.price, image:prod.image, qty:1 }); }
  persistCart(); updateCartUI();
  openCart();
}

function removeFromCart(id){
  CART = CART.filter(i=>i.id !== id);
  persistCart(); updateCartUI();
}

function updateCartUI(){
  cartItemsEl.innerHTML = '';
  let total = 0;
  CART.forEach(item=>{
    const li = document.createElement('li');
    li.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <div style="flex:1">
        <div style="font-weight:600">${item.title}</div>
        <div style="color:#6b7280;font-size:0.9rem">Qty: ${item.qty}</div>
      </div>
      <div style="font-weight:700">${currency(item.price * item.qty)}</div>
      <button class="remove" data-id="${item.id}" style="margin-left:0.5rem;background:none;border:none;color:var(--accent);cursor:pointer">Remove</button>
    `;
    cartItemsEl.appendChild(li);
    total += item.price * item.qty;
  });

  // attach removes
  cartItemsEl.querySelectorAll('.remove').forEach(btn=>{
    btn.addEventListener('click', e=> removeFromCart(e.currentTarget.dataset.id));
  });

  cartTotalEl.textContent = currency(total);
  cartCount.textContent = CART.reduce((s,i)=>s+i.qty,0);
}

// cart open/close
function openCart(){ cartEl.setAttribute('aria-hidden','false'); cartEl.style.width='360px'; updateCartUI(); }
function closeCart(){ cartEl.setAttribute('aria-hidden','true'); cartEl.style.width='0'; }

cartBtn.addEventListener('click', ()=> openCart());
if(cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
document.getElementById('cartClose')?.addEventListener('click', closeCart);

// Checkout (placeholder)
checkoutBtn?.addEventListener('click', ()=>{
  // In production: create checkout with Shopify Storefront API (server-side) and redirect to checkout.webUrl
  alert('Proceeding to checkout — replace this with Shopify Storefront checkout integration.');
});

// Interaction wiring
purposeFilter.addEventListener('change', applyFilters);
strengthFilter.addEventListener('change', applyFilters);
formFilter.addEventListener('change', applyFilters);
searchInput.addEventListener('input', ()=>{ currentPage = 1; applyFilters(); });
sortSelect.addEventListener('change', applyFilters);
document.getElementById('loadMore').addEventListener('click', ()=>{ currentPage += 1; applyFilters(); });

// Subscribe form (demo)
document.getElementById('subscribeForm').addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('subscribeEmail').value.trim();
  if(email) { alert('Subscribed: ' + email); document.getElementById('subscribeEmail').value=''; }
});

// JSON-LD injection for SEO (collection + product snippets)
function injectJsonLd(){
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "PeptiLux Products",
    "description": "PeptiLux curated peptide product collection.",
    "hasPart": filtered.slice(0,20).map(p=>({
      "@type":"Product",
      "name": p.title,
      "image": p.image,
      "description": p.subtitle,
      "sku": p.id,
      "offers": { "@type":"Offer", "price": p.price.toFixed(2), "priceCurrency":"USD", "availability":"https://schema.org/InStock" }
    }))
  };

  // remove old script if present
  const existing = document.getElementById('peptilux-jsonld');
  if(existing) existing.remove();
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.id = 'peptilux-jsonld';
  s.text = JSON.stringify(collection);
  document.head.appendChild(s);
}

// initial mount
function init(){
  populateFilters();
  applyFilters();
  loadCart();
  yearSpan.textContent = new Date().getFullYear();
  injectJsonLd();
}

init();

/* -------------------------
  Integration & Handoff Notes (short summary for devs)
  - DISCOUNTS: Shopify Admin > Discounts (activate). To show codes UI, fetch Admin API server-side.
  - AFFILIATES: Install affiliate app then paste vendor snippet into your Shopify theme.liquid head. Use UTM/cookie to capture affiliate_id and add it to order via checkout attributes or metafields.
  - CHECKOUT: Replace checkoutBtn handler with Storefront API call to create checkout (server side) and redirect to checkout.webUrl.
  - SEO: Move JSON-LD and meta tags onto server-side or Shopify Liquid templates for best SEO.
--------------------------*/
