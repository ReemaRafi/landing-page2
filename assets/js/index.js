// ===== Theme Toggle =====
const themeSwitch = document.getElementById('themeSwitch');
const rootHtml = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) rootHtml.setAttribute('data-theme', savedTheme);
if (themeSwitch) themeSwitch.checked = rootHtml.getAttribute('data-theme') === 'dark';
themeSwitch?.addEventListener('change', () => {
  const theme = themeSwitch.checked ? 'dark' : 'light';
  rootHtml.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});

// ===== Countdown Timer =====
const countdownEl = document.getElementById('countdown');
const eventDate = new Date('Nov 30, 2025 10:00:00 GMT+0500').getTime();
function updateCountdown() {
  const now = Date.now();
  const diff = eventDate - now;
  if (diff <= 0) {
    countdownEl.textContent = 'Event Started!';
    return;
  }
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);
  countdownEl.textContent = `${d}d ${h}h ${m}m ${s}s left`;
}
if (countdownEl) {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ===== Simple Session Timer (Login box) =====
let secs = 0;
const sessionTimerEl = document.getElementById('sessionTimer');
setInterval(() => {
  secs++;
  if (sessionTimerEl) {
    const mm = String(Math.floor(secs / 60)).padStart(2,'0');
    const ss = String(secs % 60).padStart(2,'0');
    sessionTimerEl.textContent = `Session: ${mm}:${ss}`;
  }
}, 1000);

// ===== Bootstrap Validation =====
(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      } else {
        event.preventDefault()
        // Simulate success
        const el = form.closest('section, .col-lg-6, .col-md-4, .col-md-6') || form;
        const msg = document.createElement('div');
        msg.className = 'alert alert-success mt-3';
        msg.textContent = '✅ Submitted successfully!';
        form.after(msg);
        setTimeout(() => msg.remove(), 4000);
        form.reset();
      }
      form.classList.add('was-validated')
    }, false)
  })
})();

// ===== Newsletter & Contact Feedback =====
document.getElementById('newsletterForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  const msg = document.getElementById('newsletterMsg');
  if (!email) return;
  msg.textContent = 'Thanks! Please check your inbox to confirm.';
  this.reset();
});

document.getElementById('contactForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  const msg = document.getElementById('contactMsg');
  if (msg) { msg.textContent = 'Message received — we will get back to you shortly.'; }
  this.reset();
});

// ===== Framer Motion (Motion One) Animations =====
const { animate, stagger } = window.motion || {};
const appearOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const type = el.getAttribute('data-animate');
      const delay = parseFloat(el.getAttribute('data-delay') || '0');
      const base = { duration: 0.6, easing: 'ease-out', delay };
      switch (type) {
        case 'slideInLeft':
          animate(el, { opacity: [0,1], transform: ['translateX(-24px)','translateX(0)'] }, base);
          break;
        case 'slideInRight':
          animate(el, { opacity: [0,1], transform: ['translateX(24px)','translateX(0)'] }, base);
          break;
        case 'fadeInUp':
          animate(el, { opacity: [0,1], transform: ['translateY(16px)','translateY(0)'] }, base);
          break;
        case 'scaleIn':
          animate(el, { opacity: [0,1], transform: ['scale(0.95)','scale(1)'] }, base);
          break;
        default:
          animate(el, { opacity: [0,1] }, base);
      }
      observer.unobserve(el);
    }
  })
}, appearOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
