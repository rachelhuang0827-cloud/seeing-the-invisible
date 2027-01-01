document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-header nav');
  if (button && nav) {
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Close' : 'Menu';
    });
  }
  const links = document.querySelectorAll('.side-nav a');
  if ('IntersectionObserver' in window && links.length) {
    const sections = [...links].map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-18% 0px -68% 0px' });
    sections.forEach(section => observer.observe(section));
  }
});
