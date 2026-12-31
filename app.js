/* Vishakha Footwear — static, database-free site data loader.
   Editable catalogue and shop settings live in /data/*.json. */
const DATA = { products: [], categories: [], site: {} };
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

async function loadJSON(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(path + ' returned ' + response.status);
    return await response.json();
  } catch (error) {
    console.error('Vishakha data load failed:', error);
    return fallback;
  }
}

function categoryPage() {
  const file = location.pathname.split('/').pop().replace('.html','');
  return file === 'products' || file === 'index' || !file ? 'all' : file;
}

function renderProductCard(product) {
  const image = product.image || 'https://placehold.co/800x900/f2eee5/4c4035?text=Vishakha+Footwear';
  const price = product.price ? '₹' + Number(product.price).toLocaleString('en-IN') : 'Price on enquiry';
  return `<article class="product-card">
    <a class="product-photo" href="product.html?item=${encodeURIComponent(product.id)}">
      <img loading="lazy" src="${escapeHTML(image)}" alt="${escapeHTML(product.name)}">
      <span class="product-tag">${escapeHTML(product.badge || product.category)}</span>
    </a>
    <div class="product-info">
      <h3>${escapeHTML(product.name)}</h3>
      <p>${escapeHTML(product.description || 'Ask us for details and availability.')}</p>
      <a class="product-link" href="product.html?item=${encodeURIComponent(product.id)}">Discover this style <b>↗</b></a>
      <span class="catalogue-price">${escapeHTML(price)}</span>
    </div>
  </article>`;
}

function renderCatalogue() {
  const grid = $('.product-grid');
  if (!grid) return;
  const current = categoryPage();
  const category = DATA.categories.find(item => item.slug === current || item.slug === current.replace('sports','sports-casual'));
  const selected = DATA.products
    .filter(product => product.active !== false && (current === 'all' || product.category === category?.name))
    .sort((a,b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  grid.innerHTML = selected.length
    ? selected.map(renderProductCard).join('')
    : '<p class="empty-catalogue">New styles are being added. Please check back soon.</p>';
  const countText = current === 'all'
    ? selected.length + ' styles · ' + DATA.categories.filter(item=>item.active!==false).length + ' collections'
    : selected.length + (selected.length === 1 ? ' style in this edit' : ' styles in this edit');
  const count = $('.catalogue-head > p');
  if (count) count.textContent = countText;
  const toolbar = $('.catalogue-toolbar span:last-child');
  if (toolbar) toolbar.textContent = current === 'all' ? 'Price on enquiry' : selected.length + ' styles';
  const toolbarLabel = $('.catalogue-toolbar span:first-child');
  if (toolbarLabel) toolbarLabel.textContent = current === 'all' ? 'Explore the selection' : (category?.name || 'Collection') + ' selection';
}

function renderProductDetail() {
  const id = new URLSearchParams(location.search).get('item');
  if (!id) return;
  const product = DATA.products.find(item => item.id === id || item.name === id);
  if (!product) {
    const name = $('#detailName');
    if (name) name.textContent = 'Style not found';
    return;
  }
  const name = $('#detailName'), category = $('#detailCategory');
  const image = $('#detailImg'), description = $('#detailDesc');
  const price = $('.detail-copy .price');
  if (name) name.textContent = product.name;
  if (category) category.textContent = product.category + ' collection';
  if (image) { image.src = product.image; image.alt = product.name; }
  if (description) description.textContent = product.description || 'Ask the store about current availability, sizes and colours.';
  if (price) price.textContent = product.price ? '₹' + Number(product.price).toLocaleString('en-IN') : 'Price on enquiry';
  document.title = product.name + ' | ' + (DATA.site.businessName || 'Vishakha Footwear');
}

function applySiteSettings() {
  const site = DATA.site;
  if (site.businessName) {
    $$('.brand').forEach(el => { const small = $('small',el); el.firstChild.textContent = site.businessName; if (small && site.tagline) small.textContent = site.tagline; });
    $$('.footer-brand').forEach(el => el.textContent = site.businessName);
    $$('footer .footer-bottom span:first-child').forEach(el => el.textContent = '© ' + new Date().getFullYear() + ' ' + site.businessName);
  }
  if (site.announcement) $$('.topline').forEach(el => el.textContent = site.announcement);
  const card = $('.contact-card');
  if (card) {
    const details = [];
    if (site.address) details.push('Address · ' + site.address);
    if (site.phone) details.push('Phone · ' + site.phone);
    if (site.whatsapp) details.push('WhatsApp · ' + site.whatsapp);
    if (site.hours) details.push('Hours · ' + site.hours);
    const paragraph = $('p',card);
    if (paragraph) paragraph.textContent = details.length ? details.join(' | ') : 'Store address, phone number and opening hours will appear here once confirmed.';
    if (site.phone) {
      const link = document.createElement('a'); link.href = 'tel:' + site.phone.replace(/[^+\d]/g,''); link.textContent = 'Call the store ↗'; card.append(link);
    }
    if (site.whatsapp) {
      const link = document.createElement('a'); link.href = 'https://wa.me/' + site.whatsapp.replace(/\D/g,''); link.target = '_blank'; link.rel = 'noopener'; link.textContent = 'WhatsApp ↗'; card.append(link);
    }
    if (site.instagramUrl) {
      const link = document.createElement('a'); link.href = site.instagramUrl; link.target = '_blank'; link.rel = 'noopener'; link.textContent = 'Instagram ↗'; card.append(link);
    }
  }
}

function setupMenu() {
  const button = $('#menuBtn');
  if (button) button.addEventListener('click', () => $('#mainNav')?.classList.toggle('open'));
}

function setupSizes() {
  $$('[data-size]').forEach(button => button.addEventListener('click', () => {
    $$('[data-size]').forEach(item => item.classList.remove('chosen'));
    button.classList.add('chosen');
  }));
}

function setupWelcomeAndMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const welcome = document.createElement('div');
  welcome.className = 'indian-welcome';
  welcome.setAttribute('role','dialog');
  welcome.setAttribute('aria-label','Vishakha Footwear welcome');
  welcome.innerHTML = '<div class="welcome-frame"><div class="welcome-mandala" aria-hidden="true">❋</div><div class="welcome-namaste">नमस्ते</div><div class="welcome-sub">आपका हार्दिक स्वागत है</div><div class="welcome-shop">विशाखा फुटवियर में आपका स्वागत है</div><div class="welcome-rule"></div></div>';
  document.body.prepend(welcome);
  if (sessionStorage.getItem('vishakhaWelcomeSeen')) welcome.classList.add('is-gone');
  else {
    sessionStorage.setItem('vishakhaWelcomeSeen','1');
    setTimeout(() => welcome.classList.add('is-gone'), reduce ? 500 : 2600);
    setTimeout(() => welcome.remove(), reduce ? 1400 : 3600);
  }
  document.body.classList.add('reveal-ready');
  const targets = $$('main section, .product-card, footer .footer-grid > div');
  targets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !reduce) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.08,rootMargin:'0px 0px -35px 0px'});
    targets.forEach(el => observer.observe(el));
  } else targets.forEach(el => el.classList.add('is-visible'));
}

function setupPageTransitions() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;
    let url; try { url = new URL(href,location.href); } catch { return; }
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); document.body.classList.add('page-leaving');
      setTimeout(() => location.href = url.href,260);
    });
  });
}

async function initVishakha() {
  const [products,categories,site] = await Promise.all([
    loadJSON('data/products.json',[]),
    loadJSON('data/categories.json',[]),
    loadJSON('data/site.json',{})
  ]);
  DATA.products = Array.isArray(products) ? products : [];
  DATA.categories = Array.isArray(categories) ? categories : [];
  DATA.site = site && typeof site === 'object' ? site : {};
  applySiteSettings();
  renderCatalogue();
  renderProductDetail();
  setupMenu();
  setupSizes();
  setupWelcomeAndMotion();
  setupPageTransitions();
}
initVishakha();


/* Scroll-camera movement and interactive footwear construction */
function setupCinematicCamera() {
  const hero = document.querySelector('[data-scroll-camera]');
  const image = document.querySelector('[data-camera-image]');
  if (hero && image && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const update = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      image.style.transform = 'scale(' + (1.06 + progress * .13) + ') translate3d(0,' + (progress * 7) + '%,0)';
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, {passive:true});
    update();
  }
  const stage = document.getElementById('explodedStage');
  const toggle = document.getElementById('assemblyToggle');
  if (stage && toggle) toggle.addEventListener('click', () => {
    const assembled = stage.classList.toggle('is-assembled');
    toggle.innerHTML = assembled ? 'Separate the layers <span>↗</span>' : 'View construction <span>↗</span>';
  });
}
document.addEventListener('DOMContentLoaded', setupCinematicCamera);
