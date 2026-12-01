/* Blocking head script: shared by every page, before styles paint. */
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try { choice = localStorage.getItem('portfolio-theme'); } catch (_) {}
  if (choice !== 'light' && choice !== 'dark') choice = null;

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#141414' : '#fcfcfc');
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    const ru = document.documentElement.lang === 'ru';
    document.querySelectorAll('[data-theme-choice], [data-theme-toggle]').forEach(button => {
      const target = button.dataset.themeChoice || (theme === 'dark' ? 'light' : 'dark');
      button.setAttribute('aria-label', ru ? (target === 'dark' ? 'Тёмная тема' : 'Светлая тема') : (target === 'dark' ? 'Dark theme' : 'Light theme'));
      if (button.hasAttribute('data-theme-toggle')) button.querySelector('img').src = `./assets/figma/${target === 'dark' ? 'moon' : 'sun'}.svg`;
    });
  }
  function set(theme) {
    choice = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
    apply(theme);
  }
  apply(choice || (system.matches ? 'dark' : 'light'));
  system.addEventListener('change', () => { if (!choice) apply(system.matches ? 'dark' : 'light'); });
  addEventListener('storage', event => {
    if (event.key !== 'portfolio-theme' && event.key !== null) return;
    choice = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
    apply(choice || (system.matches ? 'dark' : 'light'));
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-theme-choice], [data-theme-toggle]');
    if (button) set(button.dataset.themeChoice || (document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  });
  document.addEventListener('DOMContentLoaded', () => apply(document.documentElement.dataset.theme));
  document.addEventListener('languagechange', () => apply(document.documentElement.dataset.theme));
})();
