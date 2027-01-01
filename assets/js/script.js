// Only the mobile menu and footer year need JavaScript.
// All pages remain usable even if JavaScript is disabled.
(() => {
  const menuBtn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if (menuBtn && links) {
    menuBtn.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
