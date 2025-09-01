// Floating CTA always visible on scroll
window.addEventListener('scroll', function() {
  const cta = document.querySelector('.floating-cta');
  if (window.scrollY > 100) {
    cta.style.boxShadow = '0 4px 16px rgba(184,0,28,0.18)';
  } else {
    cta.style.boxShadow = '0 2px 12px rgba(26,0,51,0.2)';
  }
});
// Smooth scroll for nav links
const navLinks = document.querySelectorAll('.main-nav ul li a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
// Simple form handler (demo only)
document.querySelector('.estimate-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you! We have received your request and will contact you soon.');
  this.reset();
});
