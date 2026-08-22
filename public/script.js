const button = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');

button.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  button.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  button.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('scroll', () => {
    const y = Math.min(scrollY, innerHeight);
    document.querySelector('.hero-photo').style.transform = `scale(1.03) translateY(${y * .055}px)`;
  }, { passive: true });
}
