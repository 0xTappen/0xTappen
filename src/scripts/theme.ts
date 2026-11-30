type ThemePreference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme-preference';

function getStoredPreference(): ThemePreference {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch {
    // Graceful failure when storage is blocked
  }
  return 'system';
}

function resolveTheme(pref: ThemePreference): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(pref: ThemePreference) {
  const resolved = resolveTheme(pref);
  const root = document.documentElement;
  if (resolved === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  root.setAttribute('data-theme-pref', pref);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', resolved === 'dark' ? '#181818' : '#FFF5E6');
  }

  document.querySelectorAll<HTMLButtonElement>('[data-theme-option]').forEach((btn) => {
    const isSelected = btn.getAttribute('data-theme-option') === pref;
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  });
}

export function initThemeControls() {
  const current = getStoredPreference();
  applyTheme(current);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pref = btn.getAttribute('data-theme-option') as ThemePreference | null;
      if (!pref) return;
      try {
        localStorage.setItem(STORAGE_KEY, pref);
      } catch {
        // Ignore storage errors
      }
      applyTheme(pref);
    });
  });

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', () => {
    if (getStoredPreference() === 'system') {
      applyTheme('system');
    }
  });
}
