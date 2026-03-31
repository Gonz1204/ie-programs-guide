// Smooth nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? '#ffffff'
          : 'rgba(255,255,255,0.75)';
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => observer.observe(s));

// Animate bars on scroll into view
const bars = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'width 1s ease';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

bars.forEach(b => {
  const originalWidth = b.style.width;
  b.style.width = '0%';
  barObserver.observe(b);
  // Restore after a tick so the animation triggers
  requestAnimationFrame(() => { b.style.width = originalWidth; });
});
