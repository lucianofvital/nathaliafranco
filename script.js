/**
 * NATHÁLIA FRANCO ADVOCACIA - CORE SCRIPT
 * Responsibilities: GSAP Animations, Navigation, FAQ & Accessibility
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicialização dos Ícones Lucide
  if (window.lucide) {
    lucide.createIcons();
  }
  
  // 2. Registra plugins do GSAP
  gsap.registerPlugin(ScrollTrigger);
  
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // 3. Header Behavior on Scroll
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('py-2');
      header.classList.remove('py-4');
    } else {
      header.classList.add('py-4');
      header.classList.remove('py-2');
    }
  }, { passive: true });
  
  // 4. Menu Mobile
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', !isHidden);
    });
    
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  
  // 5. FAQ Accordion Interativo
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(button => {
    button.addEventListener('click', () => {
      const item = button.parentElement;
      const content = item.querySelector('.faq-content');
      const icon = button.querySelector('[data-lucide]');
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      
      // Fecha todos os outros itens
      faqButtons.forEach(otherBtn => {
        if (otherBtn !== button) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherBtn.parentElement.querySelector('.faq-content').classList.add('hidden');
          const otherIcon = otherBtn.querySelector('[data-lucide]');
          if (otherIcon) {
            otherIcon.classList.remove('rotate-45');
          }
        }
      });
      
      // Alterna o item atual
      if (isExpanded) {
        button.setAttribute('aria-expanded', 'false');
        content.classList.add('hidden');
        if (icon) icon.classList.remove('rotate-45');
      } else {
        button.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        if (icon) icon.classList.add('rotate-45');
      }
    });
  });
  
  // 6. GSAP Animations (se não houver preferência por movimento reduzido)
  if (!prefersReducedMotion) {
    // Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    heroTl.from('.hero-content > *', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15
      })
      .from('.hero-image-container', {
        opacity: 0,
        scale: 0.96,
        duration: 1,
      }, '-=0.6');
    
    // Scroll Reveal para Seções
    gsap.utils.toArray('.service-card').forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'power2.out'
      });
    });
    
    gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: index * 0.12,
        ease: 'power2.out'
      });
    });
  }
});