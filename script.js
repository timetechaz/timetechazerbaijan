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
  window.location.href = `mailto:timetech.az@gmail.com?subject=${encodeURIComponent('Saytdan müraciət: ' + f.get('topic'))}&body=${encodeURIComponent(body)}`;
  e.target.querySelector('.form-note').textContent = 'Təşəkkürlər! E-poçt proqramınız açılır.';
});
