/* NEXGEN - JavaScript */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
});

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 50));
  
  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    toggle?.classList.remove('active');
    menu?.classList.remove('active');
  }));
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  });
});
