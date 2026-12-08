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

// Görünəndə animasiya + sayğaclar
const countUp = el => {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const t = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n + (n === target && target !== 100 && target !== 24 ? '+' : '');
    if (n === target) clearInterval(t);
  }, 30);
};
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.section .container, .card').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Əlaqə forması (hələlik yalnız e-poçt proqramını açır)
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
  window.location.href = `mailto:info@timetech.az?subject=${encodeURIComponent('Saytdan müraciət')}&body=${encodeURIComponent(body)}`;
  e.target.querySelector('.form-note').textContent = 'Təşəkkürlər! E-poçt proqramınız açılır.';
});
