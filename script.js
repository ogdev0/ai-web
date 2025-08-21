// ProjectTakker portfolio interactions

// Theme toggle
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const saved = localStorage.getItem('theme');
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
if (saved === 'light' || (!saved && prefersLight)) root.classList.add('light');
if (themeBtn) {
  themeBtn.setAttribute('aria-pressed', root.classList.contains('light'));
  themeBtn.textContent = root.classList.contains('light') ? '☀' : '☾';
  themeBtn.addEventListener('click', () => {
    root.classList.toggle('light');
    const on = root.classList.contains('light');
    themeBtn.setAttribute('aria-pressed', on);
    themeBtn.textContent = on ? '☀' : '☾';
    localStorage.setItem('theme', on ? 'light' : 'dark');
  });
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Stars canvas (subtle parallax)
(function stars(){
  const canvas = document.getElementById('stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, points;
  const COUNT = 180;
  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    points = Array.from({length: COUNT}, () => ({
      x: Math.random()*w,
      y: Math.random()*h,
      z: Math.random()*0.7 + 0.3,
      r: Math.random()*1.6 + .2
    }));
    draw();
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    for (const p of points){
      ctx.globalAlpha = 0.4 * p.z;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const dx = (e.clientX / w - 0.5) * 10;
    const dy = (e.clientY / h - 0.5) * 10;
    for (const p of points){
      p.x += (dx * p.z) * 0.05;
      p.y += (dy * p.z) * 0.05;
      if (p.x < 0) p.x += w; if (p.x > w) p.x -= w;
      if (p.y < 0) p.y += h; if (p.y > h) p.y -= h;
    }
    draw();
  }, {passive:true});
})();

// Reveal on scroll
(function reveal(){
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || items.length === 0) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries){
      if (e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  }, {threshold: 0.15});
  items.forEach(el => io.observe(el));
})();

// Tilt effect on .tilt cards
(function tilt(){
  const cards = document.querySelectorAll('.tilt');
  const MAX = 10;
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * -2 * MAX;
      const ry = (px - 0.5) * 2 * MAX;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// Contact form (demo only)
window.handleContact = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget));
  alert(`Thanks ${data.name}! I’ll reply to ${data.email} ASAP.`);
  e.currentTarget.reset();
  return false;
};

// Make glitch text attribute correct
document.querySelectorAll('.glitch').forEach(el => {
  el.setAttribute('data-text', el.textContent.trim());
});
