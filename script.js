// ============================================
// DKT ESTRATEGIA CONTABLE S.A.C.
// Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // === Mobile Menu Toggle ===
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // === Scroll Animations (Intersection Observer) ===
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));

  // === Navbar shadow on scroll ===
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // === Contact Form Handler ===
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value;
      const email = document.getElementById('email').value;
      const servicio = document.getElementById('servicio').value;
      const mensaje = document.getElementById('mensaje').value;

      // Build WhatsApp message
      let whatsappMsg = `Hola, soy ${nombre}.%0A`;
      whatsappMsg += `Correo: ${email}%0A`;
      if (servicio) {
        whatsappMsg += `Servicio de interés: ${servicio}%0A`;
      }
      whatsappMsg += `Mensaje: ${mensaje}`;

      // Redirect to WhatsApp
      window.open(`https://wa.me/51969969515?text=${whatsappMsg}`, '_blank');

      // Show success feedback
      const btn = document.getElementById('btnSubmit');
      btn.textContent = '¡Mensaje enviado!';
      btn.style.background = '#25D366';

      setTimeout(() => {
        btn.textContent = 'Enviar Mensaje';
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // === Smooth scroll for anchor links ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
