/*
  main.js
  - Animaciones al hacer scroll (IntersectionObserver)
  - Scroll suave para enlaces internos
  - Botón WhatsApp flotante
*/

// Añade el año actual en el footer
document.addEventListener('DOMContentLoaded', function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll para enlaces internos (si el navegador no lo soporta)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').slice(1);
      if(!targetId) return; // saltar si es solo '#'
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Animaciones de aparición al hacer scroll usando IntersectionObserver
  const observerOptions = {threshold:0.12};
  const revealObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        // Si no queremos animar de nuevo, desconectar
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Staggered reveal específico para las tarjetas de productos
  // Cuando la sección `#products` entra en vista, aplicamos 'visible' a cada tarjeta con un pequeño delay
  const productsSection = document.getElementById('products');
  if(productsSection){
    const prodObserver = new IntersectionObserver((entries)=>{
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const cards = entry.target.querySelectorAll('.product-card');
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 120);
          });
          prodObserver.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    prodObserver.observe(productsSection);
  }

  // Botón WhatsApp: apoyo para abrir en nueva ventana
  const whatsappFloat = document.getElementById('whatsapp-float');
  if(whatsappFloat){
    whatsappFloat.addEventListener('click', function(e){
      // Evitar comportamiento por defecto para manejar en JS si es necesario
      // Aquí solo dejamos que el enlace abra en nueva pestaña por target="_blank"
    });
  }
});
