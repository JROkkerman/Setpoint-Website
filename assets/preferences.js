// Run before the stylesheet so a returning visitor sees their theme immediately.
(() => {
  const root = document.documentElement;
  const themeKey = 'setpoint.theme';
  const languageKey = 'setpoint.language';
  const links = [...document.querySelectorAll('link[hreflang]')];
  const alternates = new Map(links.map(link => [link.hreflang, link.href]));

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
  }

  // Localized paths are direct links. Only the original English URLs negotiate language.
  if (root.lang === 'en') {
    const preferred = navigator.languages.map(tag => tag.split('-')[0]);
    const lang = read(languageKey) || preferred.find(code => alternates.has(code));
    if (lang && lang !== 'en' && alternates.has(lang) && !document.referrer.startsWith(location.origin + '/')) {
      const url = new URL(alternates.get(lang));
      url.search = location.search;
      url.hash = location.hash;
      location.replace(url);
      return;
    }
  }

  function applyTheme(theme) {
    const light = theme === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    document.querySelector('meta[name="theme-color"]').content = light ? '#f0f7f2' : '#061311';
    const button = document.querySelector('.theme');
    if (!button) return;
    button.title = light ? button.dataset.dark : button.dataset.light;
    button.setAttribute('aria-label', button.title);
    button.hidden = false;
    for (const screen of document.querySelectorAll('[data-preview]')) {
      const url = screen.getAttribute('src').replace(/-(dark|light)-/, '-' + root.dataset.theme + '-');
      if (url !== screen.getAttribute('src')) screen.src = url;
    }
  }

  applyTheme(read(themeKey));
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(root.dataset.theme);
    document.querySelector('.theme').addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
      save(themeKey, root.dataset.theme);
    });
    const menus = document.querySelectorAll('.picker');
    function closeMenus(except) {
      for (const menu of menus) {
        if (menu !== except) menu.open = false;
      }
    }
    document.addEventListener('click', event => {
      const choice = event.target.closest('.languages a');
      if (choice) {
        save(languageKey, choice.hreflang);
        choice.hash = location.hash;
      }
      closeMenus(event.target.closest('summary')?.closest('.picker'));
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      document.querySelector('.picker[open] summary')?.focus();
      closeMenus();
    });
    document.addEventListener('focusin', event => closeMenus(event.target.closest('.picker')));
    window.addEventListener('pageshow', event => {
      if (event.persisted) {
        closeMenus();
        applyTheme(read(themeKey) || root.dataset.theme);
      }
    });
    window.addEventListener('storage', event => {
      if (event.key === themeKey) applyTheme(event.newValue);
    });
  });
})();
