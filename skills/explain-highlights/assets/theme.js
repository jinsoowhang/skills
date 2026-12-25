(() => {
  const storageKey = 'explain-highlights-appearance';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let appearance = 'system';

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') appearance = saved;
  } catch {
    // The current page can still switch themes without browser storage.
  }

  function applyAppearance() {
    const theme = appearance === 'system' ? (system.matches ? 'dark' : 'light') : appearance;
    document.documentElement.dataset.theme = theme;
  }

  applyAppearance();
  system.addEventListener('change', applyAppearance);

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('[data-appearance]');
    if (!control) return;

    control.value = appearance;
    control.addEventListener('change', () => {
      appearance = control.value;
      applyAppearance();
      try {
        localStorage.setItem(storageKey, appearance);
      } catch {
        // Preserve the selected theme for the current page.
      }
    });
  });
})();
