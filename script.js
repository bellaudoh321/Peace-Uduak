        document.addEventListener('DOMContentLoaded', () => {
          const hamburgerBtn = document.querySelector('.hamburger');
          const navMenu = document.getElementById('primary-navigation');
          const navLinks = document.querySelectorAll('nav a');
          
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
          
          window.addEventListener('resize', () => {
            if (window.innerWidth >= 768 && navMenu.classList.contains('is-open')) {
              toggleMenu();
            }
          });
        });