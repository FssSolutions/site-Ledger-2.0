// Where the SiteLedger app is hosted, e.g. 'https://app.example.com'.
// Leave empty until it is known: "Open the app" buttons then go to the
// contact section, and Privacy / Terms links do the same.
const APP_URL = '';

(function () {
  const base = APP_URL.replace(/\/+$/, '');
  if (base) {
    document.querySelectorAll('[data-app-link]').forEach(a => { a.href = base + '/'; });
    document.querySelectorAll('[data-app-path]').forEach(a => { a.href = base + a.dataset.appPath; });
  }

  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      links.classList.toggle('open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    links.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }
})();
