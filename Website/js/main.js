/**
 * SITE PATRIMOINE DE LUTTER - Scripts Principaux (Vanilla JS)
 * Gestion du Header dynamique, de la navigation mobile et des interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Détection du Scroll pour le Header selon TEMPLATE.md
  const header = document.querySelector('.site-header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Écoute de l'événement scroll avec un léger throttle
  window.addEventListener('scroll', handleScroll, { passive: true });
  // Vérification initiale au chargement
  handleScroll();

  // 2. Menu Mobile (Burger)
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
    });

    // Fermer le menu lors du clic sur un lien
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Fermeture si clic à l'extérieur
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Animation d'entrée douce pour les cartes de la grille
  const cards = document.querySelectorAll('.topic-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.35s ease, border-color 0.35s ease';
      observer.observe(card);
    });
  }
});
