/* ============================================
   shared.js — كل الـ JS في مكان واحد
   ============================================ */

/* ── nav toggle (موبايل) ── */
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

/* ── Active nav link ── */
(function () {
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
})();

/* ── Scroll Progress Bar ── */
const bar = document.getElementById('progressBar');
if (bar) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
  });
}

/* ── تأثير الـ Overlay (اللمبة) ── */
const overlay = document.querySelector('.overlay');
window.addEventListener('scroll', () => {
  if (!overlay) return;
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  overlay.style.opacity = 1 - (scrollTop / docHeight);
});

/* ── Scroll to Top ── */
const scrollBtn = document.getElementById('scrollTopBtn');
if (scrollBtn) {
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('show', window.scrollY > 300);
  });
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Fade-in عند الـ scroll ── */
const fadeElements = document.querySelectorAll('.fade-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.15 });
fadeElements.forEach(el => observer.observe(el));

/* ── Countdown (بيشتغل بس لو في صفحة services) ── */
(function () {
  const daysEl  = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minsEl  = document.getElementById('minutes');
  const secsEl  = document.getElementById('seconds');

  /* تعريب الـ Labels */
  const labelMap = { 'Days': 'أيام', 'Hours': 'ساعات', 'Minutes': 'دقائق', 'Seconds': 'ثواني' };
  document.querySelectorAll('.count-label').forEach(label => {
    const ar = labelMap[label.textContent.trim()];
    if (ar) label.textContent = ar;
  });

  if (!daysEl) return;

  const target = new Date('2026-03-01T10:00:00').getTime();

  function animateNum(el, val) {
    if (el.textContent !== val) {
      el.textContent = val;
      el.classList.remove('animate');
      void el.offsetWidth;
      el.classList.add('animate');
    }
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      [daysEl, hoursEl, minsEl, secsEl].forEach(el => el.textContent = '00');
      return;
    }
    animateNum(daysEl,  String(Math.floor(diff / 86400000)).padStart(2, '0'));
    animateNum(hoursEl, String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0'));
    animateNum(minsEl,  String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'));
    animateNum(secsEl,  String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'));
  }
  tick();
  setInterval(tick, 1000);
})();
