const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('primary-nav');
const navLinks = nav ? nav.querySelectorAll('a') : [];
const mobileQuery = window.matchMedia('(max-width: 760px)');

function syncNavForViewport() {
  if (!menuToggle || !nav) return;
  const isMobile = mobileQuery.matches;

  if (isMobile) {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  } else {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
}

function closeNav() {
  if (!menuToggle || !nav) return;
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  mobileQuery.addEventListener('change', syncNavForViewport);
  syncNavForViewport();
}

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  reveals.forEach((item) => io.observe(item));
} else {
  reveals.forEach((item) => item.classList.add('is-visible'));
}

const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
