document.addEventListener('DOMContentLoaded', () => {
 const hamburgerBtn = document.querySelector('.hamburger');
 const navMenu = document.getElementById('primary-navigation');
 const navLinks = document.querySelectorAll('.nav-link');
 const sections = document.querySelectorAll('section');
 const navItems = document.querySelectorAll('nav li');

 const toggleMenu = () => {
  const isOpen = navMenu.classList.contains('is-open');
  navMenu.classList.toggle('is-open');
  hamburgerBtn.classList.toggle('is-active');
  hamburgerBtn.setAttribute('aria-expanded', !isOpen);
 };

 hamburgerBtn.addEventListener('click', toggleMenu);

 navLinks.forEach(link => {
  link.addEventListener('click', () => {
   if (navMenu.classList.contains('is-open')) {
    toggleMenu();
   }
  });
 });

 const observerOptions = {
  root: null,
  rootMargin: '-50% 0px -50% 0px',
  threshold: 0
 };

 const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
   if (entry.isIntersecting) {
    navItems.forEach(item => item.classList.remove('active'));

    const activeId = entry.target.id;
    const activeNavItem = document.querySelector(`a[href="#${activeId}"]`).parentElement;
    if (activeNavItem) {
     activeNavItem.classList.add('active');
    }
   }
  });
 }, observerOptions);

 sections.forEach(section => {
  observer.observe(section);
 });

 window.addEventListener('resize', () => {
  if (window.innerWidth >= 768 && navMenu.classList.contains('is-open')) {
   toggleMenu();
  }
 });
});