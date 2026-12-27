// Switches language and theme, and stores the choice in localStorage ('lang', 'theme').
function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (private mode): the choice still applies for this visit.
  }
}

function applyLang(lang: 'id' | 'en'): void {
  const root = document.documentElement;
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang);
  save('lang', lang);
  syncLang();
}

function applyTheme(theme: 'dark' | 'light'): void {
  document.documentElement.setAttribute('data-theme', theme);
  save('theme', theme);
  syncTheme();
}

function syncLang(): void {
  const current = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'id';
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === current));
  });
}

function syncTheme(): void {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isLight));
  });
}

document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
  btn.addEventListener('click', () => applyLang(btn.dataset.setLang === 'en' ? 'en' : 'id'));
});
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
  });
});

syncLang();
syncTheme();
