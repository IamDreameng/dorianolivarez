/* Dorian Olivarez — shared behaviour: nav, footer, menu, cart, product sheet.
   The cart is a front-end demo saved in the browser. Connect "Checkout" to Shopify / Stripe when going live. */

const PRODUCTS = {
  'rash-ls':  {name:'Danger Rashguard — Long Sleeve', price:70, cat:'rash', tag:'New',  img:'images/shop-rash-ls.jpg', sizes:['XS','S','M','L','XL','XXL'], sw:['#111','#d4f36a'], desc:'Compression fit, flatlock seams and sublimated graphics that won\'t crack or fade. IBJJF no-gi legal.'},
  'rash-ss':  {name:'Danger Rashguard — Short Sleeve', price:60, cat:'rash', img:'images/shop-rash-ss.jpg', sizes:['XS','S','M','L','XL','XXL'], sw:['#111','#fff'], desc:'Same compression build as the long sleeve, cut for hot gyms and summer training.'},
  'shorts':   {name:'Team Olivarez Fight Shorts', price:55, cat:'bottoms', tag:'Best seller', img:'images/shop-shorts.jpg', sizes:['28','30','32','34','36'], sw:['#111','#3a3d36'], desc:'Four-way stretch, split hem for shooting, no pockets, no Velcro. Built for wrestling-heavy training.'},
  'spats':    {name:'Competition Spats', price:50, cat:'bottoms', img:'images/shop-spats.jpg', sizes:['XS','S','M','L','XL'], sw:['#111'], desc:'Full-length compression spats with a reinforced knee panel. Pair with the fight shorts.'},
  'hoodie':   {name:'Garage Hoodie', price:80, cat:'life', img:'images/shop-hoodie.jpg', sizes:['S','M','L','XL','XXL'], sw:['#d9d6cf','#111'], desc:'Heavyweight fleece hoodie. A nod to the Houston garage where it all started.'},
  'tee':      {name:'Houston Tee', price:35, cat:'life', img:'images/shop-tee.jpg', sizes:['S','M','L','XL','XXL'], sw:['#fff','#111'], desc:'Relaxed-fit cotton tee with a small chest logo.'},
  'cap':      {name:'DO Cap', price:30, cat:'acc', img:'images/shop-cap.jpg', sizes:['One size'], sw:['#111','#d4f36a'], desc:'Six-panel cap with an embroidered DO mark and an adjustable strap.'},
  'bag':      {name:'Gym Duffel', price:90, cat:'acc', tag:'New', img:'images/shop-bag.jpg', sizes:['One size'], sw:['#111'], desc:'Water-resistant duffel with a separate wet compartment for sweaty gear.'}
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toFixed(0);
const here = location.pathname.split('/').pop() || 'index.html';

/* ---------- inject nav ---------- */
$$('header[data-nav]').forEach(h => {
  const dark = h.dataset.nav === 'dark';
  const link = (href, txt) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${txt}</a>`;
  h.className = 'nav' + (dark ? ' on-dark' : '');
  h.innerHTML = `
    <a href="index.html" class="brand"><i>DO</i>Olivarez</a>
    <nav class="nav-links" aria-label="Main">${link('index.html','Home')}${link('academy.html','Academy')}${link('about.html','About')}${link('shop.html','Fightwear')}</nav>
    <div class="nav-acts">
      <button class="cart-btn" data-open="cart" aria-label="Open cart">Cart <span class="cc">0</span></button>
      <a href="academy.html#membership" class="pill ${dark ? 'white' : 'dark'} join">Join <span class="ar">↗</span></a>
      <button class="menu-btn" data-open="menu" aria-label="Open menu"><span></span></button>
    </div>`;
});

/* ---------- inject footer + sheets + dock ---------- */
const foot = $('footer[data-foot]');
if (foot) {
  foot.className = 'foot';
  foot.innerHTML = `
    <div class="rule"></div>
    <div class="foot-top"><a href="index.html" class="brand"><i>DO</i>Olivarez</a></div>
    <div class="foot-mid">
      <h3>Built in a Houston garage. Now teaching the system that made a champion.</h3>
      <div class="tile">DO</div>
    </div>
    <div class="foot-contact">
      <a href="https://instagram.com/teamolivarez" target="_blank" rel="noopener">@teamolivarez ↗</a>
      <a href="mailto:team@dorianolivarez.com">team@dorianolivarez.com</a>
      <a href="about.html">Houston, Texas</a>
    </div>
    <div class="foot-bot">
      <span>© ${new Date().getFullYear()} Dorian Olivarez. All rights reserved.</span>
      <nav class="foot-links"><a href="index.html">Home</a><a href="academy.html">Academy</a><a href="about.html">About</a><a href="shop.html">Fightwear</a><a href="#top" class="up" aria-label="Back to top">↑</a></nav>
    </div>`;
}
document.body.insertAdjacentHTML('beforeend', `
  <div class="scrim" data-close></div>
  <div class="sheet" id="menuSheet" role="dialog" aria-label="Menu">
    <nav class="menu-list">
      <a href="index.html"${here==='index.html'?' aria-current="page"':''}>Home</a>
      <a href="academy.html"${here==='academy.html'?' aria-current="page"':''}>Academy</a>
      <a href="about.html"${here==='about.html'?' aria-current="page"':''}>About Dorian</a>
      <a href="shop.html"${here==='shop.html'?' aria-current="page"':''}>Fightwear</a>
    </nav>
    <div class="sheet-row"><a href="#" class="pill ghost plain">Log in</a><a href="academy.html#membership" class="pill dark">Join <span class="ar">↗</span></a></div>
  </div>
  <div class="sheet" id="cartSheet" role="dialog" aria-label="Cart">
    <div class="sec-top"><h3>Your cart</h3><button class="pill ghost plain" data-close>Close</button></div>
    <div class="cart-items" id="cartItems"></div>
    <div class="cart-sum"><span>Subtotal</span><b id="cartTotal">$0</b></div>
    <p class="cart-note">Shipping and taxes are calculated at checkout.</p>
    <a href="#" class="pill dark" style="width:100%;justify-content:space-between" id="checkout">Checkout <span class="ar">→</span></a>
  </div>
  <div class="sheet" id="prodSheet" role="dialog" aria-label="Product"></div>
  <div class="dock" id="dock">
    <a href="academy.html#membership" class="pill lime">Join the academy <span class="ar">↗</span></a>
    <button class="cart-btn" data-open="cart">Cart <span class="cc">0</span></button>
  </div>
  <div class="toast" id="toast" role="status"></div>`);

/* ---------- sheets ---------- */
const open = k => { document.body.classList.remove('s-menu','s-cart','s-prod'); document.body.classList.add('s-' + k); };
const close = () => document.body.classList.remove('s-menu','s-cart','s-prod');
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); if (o.dataset.open === 'cart') renderCart(); open(o.dataset.open); return; }
  if (e.target.closest('[data-close]')) close();
  if (e.target.closest('#menuSheet a')) close();
});
addEventListener('keydown', e => e.key === 'Escape' && close());

/* ---------- dock appears after first screen ---------- */
const dock = $('#dock'), first = $('.hero, .phero, .flat-head');
if (first) new IntersectionObserver(([e]) => dock.classList.toggle('show', !e.isIntersecting), {threshold:.1}).observe(first);

/* ---------- cart (saved in this browser) ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('do_cart') || '[]'); } catch (_) {}
const save = () => { try { localStorage.setItem('do_cart', JSON.stringify(cart)); } catch (_) {} };
const count = () => cart.reduce((a, i) => a + i.q, 0);
const syncCount = () => $$('.cc').forEach(c => c.textContent = count());
function add(id, size) {
  const p = PRODUCTS[id]; size = size || p.sizes[Math.min(2, p.sizes.length - 1)];
  const hit = cart.find(i => i.id === id && i.size === size);
  hit ? hit.q++ : cart.push({id, size, q:1});
  save(); syncCount(); toast(`${p.name.split(' — ')[0]} (${size}) added`);
  if (navigator.vibrate) navigator.vibrate(12);
}
function renderCart() {
  const box = $('#cartItems');
  if (!cart.length) { box.innerHTML = '<p class="cart-empty">Your cart is empty.<br><a href="shop.html" style="text-decoration:underline">Shop fightwear</a></p>'; }
  else box.innerHTML = cart.map((i, k) => { const p = PRODUCTS[i.id]; return `
    <div class="ci"><div class="img ph light" style="--img:url(${p.img})"></div>
      <div><b>${p.name}</b><small>Size ${i.size} · ${money(p.price)}</small></div>
      <div class="qty"><button data-q="${k}" data-d="-1" aria-label="Less">−</button><span>${i.q}</span><button data-q="${k}" data-d="1" aria-label="More">+</button></div>
    </div>`; }).join('');
  $('#cartTotal').textContent = money(cart.reduce((a, i) => a + PRODUCTS[i.id].price * i.q, 0));
}
$('#cartItems').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  const i = cart[b.dataset.q]; i.q += +b.dataset.d; if (i.q < 1) cart.splice(b.dataset.q, 1);
  save(); syncCount(); renderCart();
});
$('#checkout').addEventListener('click', e => { e.preventDefault(); toast('Checkout connects once the store is live'); });
syncCount();

/* ---------- product cards ---------- */
function card(id) {
  const p = PRODUCTS[id];
  return `<div class="prod" data-c="${p.cat}">
    <div class="img ph light" style="--img:url(${p.img})">
      <a href="#" class="cover" data-prod="${id}" aria-label="View ${p.name}"></a>
      ${p.tag ? `<span class="chip lime">${p.tag}</span>` : ''}
      <button class="add" data-add="${id}" aria-label="Quick add ${p.name}">+</button>
    </div>
    <a href="#" class="meta" data-prod="${id}">${p.name}<span class="price">${money(p.price)}</span>
      <span class="sw">${p.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span></a>
  </div>`;
}
$$('[data-products]').forEach(g => {
  const ids = g.dataset.products === 'all' ? Object.keys(PRODUCTS) : g.dataset.products.split(',');
  g.innerHTML = ids.map(card).join('');
});
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); add(a.dataset.add); return; }
  const p = e.target.closest('[data-prod]'); if (p) { e.preventDefault(); showProduct(p.dataset.prod); }
});
function showProduct(id) {
  const p = PRODUCTS[id], s = $('#prodSheet');
  let size = p.sizes.length === 1 ? p.sizes[0] : null;
  s.innerHTML = `
    <div class="sec-top" style="margin-bottom:12px"><span class="chip">Fightwear</span><button class="pill ghost plain" data-close>Close</button></div>
    <div class="ps-img ph light" style="--img:url(${p.img})"></div>
    <h3>${p.name}</h3><p class="ps-price">${money(p.price)}</p>
    <p class="opt-label">Size</p>
    <div class="sizes">${p.sizes.map(z => `<button class="${z === size ? 'on' : ''}">${z}</button>`).join('')}</div>
    <p class="ps-desc">${p.desc}</p>
    <div class="sheet-row"><button class="pill dark" id="psAdd" style="flex:1;justify-content:space-between">${size ? 'Add to cart' : 'Choose a size'} <span class="ar">+</span></button></div>`;
  $$('.sizes button', s).forEach(b => b.onclick = () => { size = b.textContent; $$('.sizes button', s).forEach(x => x.classList.toggle('on', x === b)); $('#psAdd').firstChild.textContent = 'Add to cart '; });
  $('#psAdd').onclick = () => { if (!size) { toast('Pick a size first'); return; } add(id, size); close(); };
  open('prod');
}

/* ---------- shop filters ---------- */
const f = $('#filters');
if (f) f.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', f).forEach(x => x.classList.toggle('on', x === b));
  $$('.prod').forEach(p => p.classList.toggle('hide', b.dataset.f !== 'all' && p.dataset.c !== b.dataset.f));
});

/* ---------- toast ---------- */
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1900); }
