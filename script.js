// ===== Theme Toggle (works across the entire site) =====
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// initialize icon based on current class
function refreshThemeIcon() {
  if (htmlEl.classList.contains('dark')) {
    themeIcon.textContent = '🌙';
  } else {
    themeIcon.textContent = '☀️';
  }
}
refreshThemeIcon();

themeBtn.addEventListener('click', () => {
  htmlEl.classList.toggle('dark');
  const mode = htmlEl.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', mode);

  // playful spin/scale
  themeIcon.style.transition = 'transform .5s ease';
  themeIcon.style.transform = 'rotate(360deg) scale(1.2)';
  setTimeout(() => (themeIcon.style.transform = ''), 500);

  refreshThemeIcon();
});

// ===== Mobile menu =====
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ===== Scroll reveal animations =====
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
reveals.forEach(el => io.observe(el));

// ===== Scroll-to-top button =====
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add('show');
    scrollBtn.classList.remove('hidden');
  } else {
    scrollBtn.classList.remove('show');
  }
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

