// Mobil menyu
const menuBtn = document.querySelector('.menu-btn');
const links = document.querySelector('.links');
menuBtn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// İl
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Mağaza ----------
const WA = '994503733305';
const UI = {
  az: { all: 'Hamısı', more: 'Daha çox göstər', ask: 'Qiymət üçün yazın', order: 'Sifariş et', msg: 'Salam! Bu məhsulla maraqlanıram: ' },
  en: { all: 'All', more: 'Show more', ask: 'Ask for price', order: 'Order', msg: 'Hello! I am interested in this product: ' },
};
let shopCat = 'all';
let shopAll = false;
const SHOP_LIMIT = 12;
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function renderShop() {
  const box = document.getElementById('products');
  if (!box || typeof PRODUCTS === 'undefined') return;
  const l = typeof lang === 'string' ? lang : 'az';
  const filters = document.querySelector('.filters');
  filters.innerHTML = [['all', { icon: '🛒', az: UI.az.all, en: UI.en.all }], ...Object.entries(CATS)]
    .map(([k, c]) => `<button type="button" data-cat="${k}" aria-pressed="${k === shopCat}">${c.icon} ${esc(c[l])}</button>`).join('');
  const q = (document.getElementById('shop-search').value || '').trim().toLowerCase();
  const list = PRODUCTS.filter(p => (shopCat === 'all' || p.cat === shopCat) &&
    (!q || (p.name + ' ' + p.az + ' ' + p.en).toLowerCase().includes(q)));
  const shown = shopAll || q ? list : list.slice(0, SHOP_LIMIT);
  box.innerHTML = shown.map(p => {
    const c = CATS[p.cat];
    const wa = `https://wa.me/${WA}?text=${encodeURIComponent(UI[l].msg + p.name)}`;
    return `<article class="product">
      <div class="p-img">${p.img ? `<img src="img/products/${p.img}.jpg" alt="${esc(p.name)}" loading="lazy">` : `<span class="p-noimg">${c.icon}</span>`}</div>
      <span class="p-cat">${esc(c[l])}</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p[l])}</p>
      <div class="p-price">${p.price ? `<strong>${p.price.toFixed(2)} ₼</strong>` : `<em>${UI[l].ask}</em>`}</div>
      <a class="btn btn-small" href="${wa}" target="_blank" rel="noopener">${UI[l].order}</a>
    </article>`;
  }).join('');
  document.getElementById('shop-empty').hidden = list.length > 0;
  const more = document.getElementById('shop-more');
  more.hidden = shown.length === list.length;
  more.textContent = `${UI[l].more} (${list.length - shown.length})`;
}
document.getElementById('shop-more').addEventListener('click', () => { shopAll = true; renderShop(); });
document.querySelector('.filters').addEventListener('click', e => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  shopCat = b.dataset.cat;
  shopAll = false;
  renderShop();
});
document.getElementById('shop-search').addEventListener('input', renderShop);

// ---------- Dil seçimi (AZ / EN) ----------
// Azərbaycan mətni HTML-in özündədir; ingilis tərcümələri buradadır.
const EN = {
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.competitions': 'Competitions',
  'nav.shop': 'Shop',
  'nav.contact': 'Contact',
  'hero.eyebrow': 'Robotics · Azerbaijan',
  'hero.slogan': 'The brand that turns time into <span>technology</span>',
  'hero.lead': 'We build custom robots, support international projects and prepare teams for global robotics competitions. Robot kits, control boards, sensors and motors — we have it all.',
  'hero.order': 'Place an order',
  'hero.products': 'View products',
  'about.title': 'About us',
  'about.p1': 'TimeTech Azerbaijan is a team specialised in robotics. We build robots to order and provide technical support to teams taking part in international projects.',
  'about.p2': 'Our goal is to grow robotics in Azerbaijan, prepare young engineers for global competitions and make every component they need easy to get.',
  'hl.1t': 'Custom robots', 'hl.1d': 'From idea to finished robot',
  'hl.2t': 'International projects', 'hl.2d': 'Technical support and advice',
  'hl.3t': 'Global competitions', 'hl.3d': 'Preparation and participation',
  'hl.4t': 'Kits and parts', 'hl.4d': 'Boards, sensors, motors',
  'svc.title': 'Our services',
  'svc.1t': 'Custom robot building', 'svc.1d': 'Design, assembly and programming of a robot that fits your needs — for education, competitions or industry.',
  'svc.2t': 'International project support', 'svc.2d': 'Engineering, components and advice for teams working on international projects.',
  'svc.3t': 'Competition preparation', 'svc.3d': 'Building and testing team robots and planning the competition strategy.',
  'svc.4t': 'Programming', 'svc.4d': 'Microcontroller programming, sensor calibration and control algorithms.',
  'comp.title': 'We take part in global competitions',
  'comp.sub': 'We build robots and compete together with teams in the following categories.',
  'comp.sumo': 'Compact, powerful robots that push the opponent out of the ring',
  'comp.line': 'Robots that follow the line at maximum speed',
  'comp.soccer': 'Teams of robots playing football',
  'comp.sat': 'Scientists of Tomorrow', 'comp.satd': 'Project competition for young inventors',
  'comp.other': 'Other global competitions', 'comp.otherd': 'International robotics olympiads and championships',
  'shop.title': 'Robot kits and components',
  'shop.sub': 'Want to build your robot yourself? We have everything you need.',
  'shop.1t': 'Robot kits', 'shop.1d': 'Complete kits for Mini Sumo, Line Follower and other robots — ready to assemble.',
  'shop.2t': 'Control boards', 'shop.2d': 'Microcontrollers and control boards — the "brain" of your robot.',
  'shop.3t': 'Sensors', 'shop.3d': 'Line, distance, light, bump and other sensors.',
  'shop.4t': 'Motors', 'shop.4d': 'DC, servo and geared motors, drivers and wheels.',
  'shop.price': 'Ask for a price',
  'shop.search': 'Search products...',
  'shop.empty': 'Nothing found. Write to us — we can order it for you.',
  'shop.note': 'Contact us on WhatsApp or by phone for stock and wholesale prices.',
  'contact.title': 'Contact',
  'contact.text': 'Write to us to order a robot, prepare for a competition or buy components — we will get back to you as soon as possible.',
  'contact.city': 'Baku, Azerbaijan',
  'form.name': 'Full name', 'form.email': 'Email', 'form.topic': 'Topic', 'form.msg': 'Message', 'form.send': 'Send',
  'form.t1': 'Robot order', 'form.t2': 'Competition preparation', 'form.t3': 'Buy a kit / components',
  'form.t4': 'International project', 'form.t5': 'Other',
  'footer.slogan': 'The brand that turns time into technology',
  'footer.rights': 'All rights reserved.',
};
const META = {
  az: { title: 'TimeTech Azerbaijan — Zamanı Texnologiyaya çevirən brend', thanks: 'Təşəkkürlər! E-poçt proqramınız açılır.', subject: 'Saytdan müraciət' },
  en: { title: 'TimeTech Azerbaijan — The brand that turns time into technology', thanks: 'Thank you! Your email app is opening.', subject: 'Website enquiry' },
};

const i18nEls = document.querySelectorAll('[data-i18n]');
const AZ = {};
i18nEls.forEach(el => { AZ[el.dataset.i18n] = el.innerHTML; });
let lang = 'az';

function setLang(l) {
  lang = l === 'en' ? 'en' : 'az';
  const dict = lang === 'en' ? EN : AZ;
  i18nEls.forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    if (!el.dataset.azPh) el.dataset.azPh = el.placeholder;
    el.placeholder = lang === 'en' ? EN[el.dataset.i18nPh] : el.dataset.azPh;
  });
  renderShop();
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  try { localStorage.setItem('lang', lang); } catch (_) {}
}
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (_) {}
const urlLang = new URLSearchParams(location.search).get('lang');
setLang(urlLang || saved || 'az');

// Görünəndə animasiya
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.section .container, .card, .tag').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Əlaqə forması (hələlik yalnız e-poçt proqramını açır)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
  window.location.href = `mailto:timetech.az@gmail.com?subject=${encodeURIComponent(META[lang].subject + ': ' + f.get('topic'))}&body=${encodeURIComponent(body)}`;
  e.target.querySelector('.form-note').textContent = META[lang].thanks;
});
