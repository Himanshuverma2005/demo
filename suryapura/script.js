/* =========================================
   SURYAPURA GRAM VIKAS PORTAL – SCRIPTS
   ========================================= */

/* ---- HAMBURGER MENU ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
// Close on nav link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ---- STICKY NAVBAR SHADOW ---- */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.08)';
  }
});

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const counters = document.querySelectorAll('.counter');
const observed = new Set();
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !observed.has(entry.target)) {
      observed.add(entry.target);
      const card = entry.target.closest('.stat-card');
      const target = parseInt(card.dataset.count);
      animateCounter(entry.target, target);
    }
  });
}, { threshold: 0.3 });
counters.forEach(c => counterObserver.observe(c));

/* ---- SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll(
  '.stat-card, .quick-card, .feature-item, .project-card, ' +
  '.announce-card, .story-card, .social-post, .ds-item'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(24px)';
      setTimeout(() => {
        entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 80 * (Array.from(revealEls).indexOf(entry.target) % 6));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
});

/* ---- ACTIVE BOTTOM NAV on scroll ---- */
const sections = ['home', 'education', 'farmer', 'panchayat', 'contact'];
const mbnItems = document.querySelectorAll('.mbn-item');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  mbnItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === '#' + current) item.classList.add('active');
  });
});

/* ---- CONTACT FORM SUBMIT ---- */
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('successMsg');
  msg.style.display = 'block';
  e.target.reset();
  msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => { msg.style.display = 'none'; }, 5000);
}

/* ---- PROGRESS BARS animate on scroll ---- */
const progressFills = document.querySelectorAll('.progress-fill, .bfill');
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const targetWidth = entry.target.style.width;
      entry.target.style.width = '0';
      requestAnimationFrame(() => {
        entry.target.style.transition = 'width 1.2s ease';
        entry.target.style.width = targetWidth;
      });
      progressObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
progressFills.forEach(el => {
  const w = el.style.width;
  el.style.width = '0';
  el.dataset.targetWidth = w;
  progressObserver.observe(el);
});

/* ---- SMOOTH HOVER on mobile nav ---- */
document.querySelectorAll('.quick-card, .ds-item').forEach(el => {
  el.addEventListener('touchstart', () => el.classList.add('touch-active'), { passive: true });
  el.addEventListener('touchend', () => el.classList.remove('touch-active'), { passive: true });
});

console.log('%c🌞 सूर्यपुरा ग्राम विकास पोर्टल', 'color:#FF8F00;font-size:16px;font-weight:bold');
console.log('%cआत्मनिर्भर, शिक्षित और डिजिटल गांव की ओर 🇮🇳', 'color:#388E3C;font-size:13px');
