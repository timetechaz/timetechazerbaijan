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

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Məhsullar ----------
const WA = '994503733305';
const UI = {
  az: { all: 'Hamısı', more: 'Daha çox göstər', ask: 'Qiymət üçün yazın', order: 'Sifariş et', msg: 'Salam! Bu məhsulla maraqlanıram: ' },
  en: { all: 'All', more: 'Show more', ask: 'Ask for price', order: 'Order', msg: 'Hello! I am interested in this product: ' },
};
let shopCat = 'all';
let shopAll = false;
const SHOP_LIMIT = 12;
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

// ---------- Komanda ----------
function renderTeam() {
  const box = document.getElementById('team');
  const has = typeof TEAM !== 'undefined' && TEAM.length > 0;
  document.getElementById('komanda').hidden = !has;
  document.querySelector('.nav-team').hidden = !has;
  if (!has) return;
  const l = typeof lang === 'string' ? lang : 'az';
  box.innerHTML = TEAM.map((m, i) => {
    const initials = m.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    return `<article class="member">
      <div class="m-photo">${m.photo ? `<img src="img/team/${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : `<span>${esc(initials)}</span>`}</div>
      <h3>${esc(m.name)}</h3>
      <p class="m-role">${esc(m.role || '')}</p>
      ${m.spec ? `<p class="m-spec">${esc(m.spec)}</p>` : ''}
      ${m.now ? `<p class="m-now">${l === 'en' ? 'Currently at' : 'Hazırda'}: <b>${esc(pick(m.now))}</b></p>` : ''}
      ${m[l] ? `<p class="m-bio">${esc(m[l])}</p>` : ''}
      ${m.tags ? `<ul class="m-tags">${m.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${m.sections ? `<button type="button" class="btn btn-ghost btn-small m-more" data-i="${i}">${l === 'en' ? 'More' : 'Ətraflı'}</button>` : ''}
    </article>`;
  }).join('');
}
// Üzv haqqında ətraflı pəncərə (mətn)
const TEAM_SECTIONS = {
  az: { edu: 'Təhsil', exp: 'Peşəkar təcrübə', cert: 'Təlimlər & sertifikatlar', comp: 'Yarış & mentorluq', focus: 'Texniki fokus', spec: 'Təcrübə & ixtisaslaşma', pub: 'Nəşr', eduDev: 'Təhsil & inkişaf', dev: 'Peşəkar inkişaf', mentor: 'Mentorluq & texniki fəaliyyət', tt: 'TimeTech-də', now: 'Hazırda işlədiyi yer', contact: 'Komanda ilə əlaqə' },
  en: { edu: 'Education', exp: 'Professional experience', cert: 'Training & certificates', comp: 'Competitions & mentoring', focus: 'Technical focus', spec: 'Experience & specialisation', pub: 'Publication', eduDev: 'Education & development', dev: 'Professional development', mentor: 'Mentoring & technical activity', tt: 'At TimeTech', now: 'Currently works at', contact: 'Contact the team' },
};
const CHIP_SECTIONS = ['focus', 'spec'];
const tmodal = document.getElementById('tmodal');
let tmLast = null, tmIndex = -1;
function pick(x) { return Array.isArray(x) ? x[lang === 'en' ? 1 : 0] : x; }
function fillMember(i) {
  const m = TEAM[i], L = TEAM_SECTIONS[lang];
  tmodal.querySelector('.tm-photo').innerHTML = m.photo ? `<img src="img/team/${esc(m.photo)}" alt="${esc(m.name)}">` : '';
  tmodal.querySelector('.cm-group').textContent = m.role || '';
  tmodal.querySelector('h3').textContent = m.name;
  tmodal.querySelector('.tm-spec').textContent = m.spec || '';
  const rows = (m.sections || []).map(sec => {
    const items = sec.items.map(x => `<li>${esc(pick(x))}</li>`).join('');
    const cls = CHIP_SECTIONS.includes(sec.k) ? 'cm-chips' : 'cm-list';
    return `<div class="cm-row"><h4>${L[sec.k] || sec.k}</h4><ul class="${cls}">${items}</ul></div>`;
  }).join('');
  tmodal.querySelector('.cm-body').innerHTML =
    (m.now ? `<div class="tm-now"><span>${L.now}</span><b>${esc(pick(m.now))}</b></div>` : '') +
    (m[lang] ? `<p class="tm-bio">${esc(m[lang])}</p>` : '') + rows +
    (m.tt ? `<div class="cm-row cm-result"><h4>${L.tt}</h4><p>${esc(pick(m.tt))}</p></div>` : '') +
    (m.motto ? `<p class="tm-motto">“${esc(pick(m.motto))}”</p>` : '');
  const c = tmodal.querySelector('.cm-apply');
  c.textContent = L.contact;
}
function openMember(i, btn) {
  tmIndex = i; tmLast = btn;
  fillMember(i);
  tmodal.hidden = false;
  document.body.style.overflow = 'hidden';
  tmodal.querySelector('.cm-box').scrollTop = 0;
  tmodal.querySelector('.cm-close').focus();
}
function closeMember() {
  if (tmodal.hidden) return;
  tmodal.hidden = true; tmIndex = -1;
  document.body.style.overflow = '';
  if (tmLast) tmLast.focus();
}
document.getElementById('team').addEventListener('click', e => {
  const b = e.target.closest('.m-more');
  if (b) openMember(+b.dataset.i, b);
});
tmodal.addEventListener('click', e => {
  if (e.target === tmodal || e.target.closest('.cm-close') || e.target.closest('.cm-apply')) closeMember();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMember(); });

// ---------- Təlimlər ----------
function renderCourses() {
  const l = typeof lang === 'string' ? lang : 'az';
  const pre = l === 'en' ? 'Hello! I would like to apply for this training: ' : 'Salam! Bu təlimə yazılmaq istəyirəm: ';
  document.querySelectorAll('.course').forEach(c => {
    const title = c.querySelector('h4').textContent.trim();
    c.querySelector('.c-btn').href = `https://wa.me/${WA}?text=${encodeURIComponent(pre + title)}`;
  });
}

// Təlim haqqında ətraflı pəncərə
const CM_LABELS = {
  az: { who: 'Kimin üçündür?', why: 'Bu dərs nə üçündür?', learn: 'Nə öyrədir?', projects: 'Dərsdə qurulan layihələr', result: 'Dərsin sonunda', apply: 'Bu təlimə müraciət et' },
  en: { who: 'Who is it for?', why: 'Why this course?', learn: 'What you will learn', projects: 'Projects built in class', result: 'By the end of the course', apply: 'Apply for this training' },
};
const cmodal = document.getElementById('cmodal');
let cmLast = null;
function openCourse(card) {
  const key = card.dataset.course;
  const d = typeof COURSES !== 'undefined' && COURSES[key] && COURSES[key][lang];
  if (!d) return;
  const L = CM_LABELS[lang];
  const group = card.closest('.tr-group').querySelector('.tr-badge').textContent;
  cmodal.querySelector('.cm-ic').textContent = card.querySelector('.c-ic').textContent;
  cmodal.querySelector('.cm-group').textContent = group;
  cmodal.querySelector('h3').textContent = card.querySelector('h4').textContent;
  cmodal.querySelector('.cm-body').innerHTML = `
    <div class="cm-row"><h4>${L.who}</h4><p>${esc(d.who)}</p></div>
    <div class="cm-row"><h4>${L.why}</h4><p>${esc(d.why)}</p></div>
    <div class="cm-row"><h4>${L.learn}</h4><ul class="cm-list">${d.learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="cm-row"><h4>${L.projects}</h4><ul class="cm-chips">${d.projects.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="cm-row cm-result"><h4>${L.result}</h4><p>${esc(d.result)}</p></div>`;
  const apply = cmodal.querySelector('.cm-apply');
  apply.href = card.querySelector('.c-btn').href;
  apply.textContent = L.apply;
  cmLast = card.querySelector('.c-more');
  cmodal.hidden = false;
  document.body.style.overflow = 'hidden';
  cmodal.querySelector('.cm-box').scrollTop = 0;
  cmodal.querySelector('.cm-close').focus();
}
function closeCourse() {
  if (cmodal.hidden) return;
  cmodal.hidden = true;
  document.body.style.overflow = '';
  if (cmLast) cmLast.focus();
}
document.getElementById('telimler').addEventListener('click', e => {
  const b = e.target.closest('.c-more');
  if (b) openCourse(b.closest('.course'));
});
cmodal.addEventListener('click', e => { if (e.target === cmodal || e.target.closest('.cm-close')) closeCourse(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCourse(); });

// ---------- Dil seçimi (AZ / EN) ----------
// Azərbaycan mətni HTML-in özündədir; ingilis tərcümələri buradadır.
const EN = {
  'nav.story': 'Our story',
  'nav.services': 'Services',
  'nav.process': 'Process',
  'nav.team': 'Team',
  'nav.competitions': 'Competitions',
  'nav.shop': 'Products',
  'nav.contact': 'Contact',

  'hero.eyebrow': 'Local engineering. Real technology.',
  'hero.slogan': 'The brand that turns time into <span>technology</span>',
  'hero.lead': 'TimeTech Azerbaijan is an engineering brand that turns ideas into real technology. We bring together design, prototyping, programming, assembly and testing across robotics, electronics, embedded systems, PCB and IoT.',
  'hero.cta': 'Discuss your project',
  'hero.cta2': 'View services',

  'story.kicker': 'Our story',
  'story.title': 'Technology starts with an idea.',
  'story.p1': 'But an idea gains its real value only when it becomes a working system.',
  'story.p2': 'TimeTech Azerbaijan is built on this approach: research the idea, prepare the technical solution, design its electronics and mechanics, program it, put it together and test it in real conditions.',
  'story.p3': 'To us, a robot is not just a moving mechanism. It is mechanics, electronics, software and engineering thinking combined into one system. The same principle applies to PCBs, embedded systems, IoT projects and custom technology prototypes.',
  'story.p4': 'TimeTech Azerbaijan does not settle for taking technology as a finished product. We focus on understanding how it works, showing how it is built and creating new solutions that fit the need.',
  'story.p5': 'Growing local engineering capability, turning ideas into prototypes and prototypes into working technology — this is the core of the TimeTech story.',
  'story.manifest': 'TIME TECH — THE BRAND THAT TURNS TIME INTO TECHNOLOGY',

  'mv.mission': 'Mission',
  'mv.missionText': 'To turn engineering and technology into accessible, applicable solutions that deliver real results — taking ideas from design to a working prototype.',
  'mv.vision': 'Vision',
  'mv.visionText': 'To be recognised as one of the reliable, creative and engineering-driven technology brands in robotics, electronics and embedded technologies in Azerbaijan.',
  'values.title': 'Our core values',
  'values.1t': 'Engineering precision', 'values.1d': 'Measure, calculate, verify and improve.',
  'values.2t': 'Practical results', 'values.2d': 'Not just ideas — working prototypes and systems.',
  'values.3t': 'Creativity', 'values.3d': 'Finding different technical approaches to problems.',
  'values.4t': 'Learning and growth', 'values.4d': 'Exploring and applying new technologies.',
  'values.5t': 'Quality', 'values.5d': 'Care in assembly, integration and testing.',
  'values.6t': 'Local production mindset', 'values.6d': 'Building technical solutions with local capability where possible.',

  'dir.kicker': 'Directions',
  'dir.title': 'From idea to working system',
  'dir.1': 'Building electronics and electronic systems.',
  'dir.2': 'Designing, assembling, programming and testing robots.',
  'dir.3': 'Microcontroller-based control and embedded systems.',
  'dir.4': 'Connecting devices and sensors over networks.',
  'dir.5': 'Designing and prototyping electronic boards.',
  'dir.6': 'Mechanical parts and enclosures designed in CAD.',
  'svc.1t': 'Robotics and mechatronics',
  'svc.1a': 'Mini Sumo robots', 'svc.1b': 'Line Follower robots', 'svc.1c': 'RoboSoccer robots',
  'svc.1d': 'Custom mobile robots', 'svc.1e': 'Autonomous and IoT-based robot systems', 'svc.1f': 'Custom robot prototypes',
  'svc.2t': 'Electronics and embedded systems',
  'svc.2a': 'Circuit design and prototyping', 'svc.2b': 'PCB design and board manufacturing',
  'svc.2c': 'Microcontroller-based control systems', 'svc.2d': 'Sensor, motor and actuator integration',
  'svc.2e': 'Projects on Arduino, ESP32 and STM32 ecosystems',
  'svc.3t': 'Mechanical design and integration',
  'svc.3a': '3D CAD modelling and mechanical part design', 'svc.3b': 'Enclosure and structural prototypes',
  'svc.3c': 'Electronics–mechanics integration', 'svc.3d': 'Assembly, tuning and functional testing',

  'proc.kicker': 'Process',
  'proc.title': 'We don’t just assemble — we design, build the electronics, program and test.',
  'proc.1': 'Understanding the need', 'proc.2': 'Concept and technical solution', 'proc.3': 'CAD / electronics design',
  'proc.4': 'Prototyping', 'proc.5': 'Programming', 'proc.6': 'Assembly and integration', 'proc.7': 'Testing and improvement',

  'team.kicker': 'Our team',
  'team.title': 'The engineers behind the projects',
  'team.sub': 'Different skills. A shared goal. One team.',

  'comp.kicker': 'Competitions',
  'comp.title': 'Don’t search for a robot. Have your own built.',
  'comp.sub': 'Want to compete in robotics? Contact us to learn about our team’s preparation and project capabilities.',
  'comp.sumo': 'Power, balance and control — compact robots for the ring.',
  'comp.line': 'Line-following robots balancing sensors, PID and speed.',
  'comp.soccer': 'Robot football that demands agility and control.',
  'comp.sat': 'Scientists of Tomorrow', 'comp.satd': 'Project competition for young engineers.',
  'comp.other': 'International competitions', 'comp.otherd': 'Global competitions and international projects.',

  'shop.kicker': 'Products',
  'shop.title': 'Our products',
  'shop.sub': 'Building your own project? Microcontrollers, sensors, motors, IoT modules and tools.',
  'shop.search': 'Search products...',
  'shop.empty': 'Nothing found. Write to us — we can order it for you.',
  'shop.note': 'Contact us on WhatsApp or by phone for stock and wholesale prices.',

  'contact.kicker': 'Contact',
  'contact.title': 'Have a robot or electronics project?',
  'contact.text': 'Let’s turn the idea into a working system together. Get in touch with TimeTech Azerbaijan.',
  'contact.city': 'Baku, Azerbaijan',
  'form.name': 'Full name', 'form.email': 'Email', 'form.topic': 'Topic', 'form.msg': 'Message', 'form.send': 'Send',
  'form.t1': 'Robot project', 'form.t2': 'Electronics / PCB', 'form.t3': 'IoT / embedded system',
  'form.t4': 'Competition preparation', 'form.t5': 'Buy products', 'form.t6': 'Other',
  'nav.trainings': 'Trainings',
  'tr.kicker': 'Trainings',
  'tr.title': 'From knowledge to a working project',
  'tr.sub': 'Hands-on lessons: real components, real circuits and a working project at the end of every lesson.',
  'tr.g1badge': 'For school students', 'tr.g1d': 'A first step into engineering — clear explanations and practical tasks.',
  'tr.g2badge': 'For adults', 'tr.g2d': 'Professional level — skills used at work and in real projects.',
  'tr.1t': 'Arduino and electronics lessons', 'tr.1d': 'Circuits, sensors, LEDs and motors; first Arduino programs and mini projects.',
  'tr.2t': '3D design lessons', 'tr.2d': 'Modelling in CAD, dimensions and preparing parts for 3D printing.',
  'tr.3t': 'IoT lessons', 'tr.3d': 'Wi-Fi connected devices: ESP32, sending sensor data to a phone, smart home projects.',
  'tr.4t': 'Professional electronics lessons', 'tr.4d': 'Analog and digital circuits, power supplies, measuring instruments, soldering and troubleshooting.',
  'tr.5t': 'PCB design lessons', 'tr.5d': 'From schematic to board: component placement, routing, Gerber files and preparing for manufacturing.',
  'tr.6t': 'Robotics lessons', 'tr.6d': 'Mechanics, electronics and software in one system: motor control, sensors, PID and competition robots.',
  'tr.apply': 'Apply',
  'tr.more': 'Details',
  'form.t7': 'Trainings',
  'form.sendWa': 'Send via WhatsApp',
  'form.sendMail': 'Send by email',
  'tag.model': 'Modelling', 'tag.print': '3D printing', 'tag.smart': 'Smart systems',
  'tag.schem': 'Circuit design', 'tag.meas': 'Measurement', 'tag.solder': 'Soldering',
  'tag.elec': 'Electronics', 'tag.sens': 'Sensors',

  'footer.slogan': 'The brand that turns time into technology',
  'footer.rights': 'All rights reserved.',
};
const META = {
  az: { title: 'TimeTech Azerbaijan — Zamanı Texnologiyaya çevirən brend', thanks: 'Təşəkkürlər! Mesajınız açılır — göndərməyi təsdiqləyin.', subject: 'Saytdan müraciət' },
  en: { title: 'TimeTech Azerbaijan — The brand that turns time into technology', thanks: 'Thank you! Your message is opening — just press send.', subject: 'Website enquiry' },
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
  renderTeam();
  if (typeof tmIndex !== "undefined" && tmIndex >= 0) fillMember(tmIndex);
  renderCourses();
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
}, { threshold: 0.12 });
document.querySelectorAll('.section .container, .dir, .value, .svc, .tag, .steps li, .course').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Əlaqə forması (hələlik yalnız e-poçt proqramını açır)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const via = e.submitter && e.submitter.dataset.via === 'mail' ? 'mail' : 'wa';
  const subject = META[lang].subject + ': ' + f.get('topic');
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
  if (via === 'mail') {
    window.location.href = `mailto:timetech.az@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  } else {
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(subject + '\n\n' + body)}`, '_blank', 'noopener');
  }
  e.target.querySelector('.form-note').textContent = META[lang].thanks;
});
