// theme.js
// Centralized theme handling for Oktob applications
// Supports Light, Dark, Sepia, Royal, and Crimson (default)
const Theme = (function () {
  const THEMES = {
    light: {
      '--primary': '#3b82f6',
      '--background': '#ffffff',
      '--text': '#212121',
    },
    dark: {
      '--primary': '#1e40af',
      '--background': '#121212',
      '--text': '#e0e0e0',
    },
    sepia: {
      '--primary': '#a67c00',
      '--background': '#fdf6e3',
      '--text': '#5b4636',
    },
    royal: {
      '--primary': '#4b0082',
      '--background': '#fafafa',
      '--text': '#212121',
    },
    crimson: {
      '--primary': '#dc143c',
      '--background': '#ffffff',
      '--text': '#212121',
    },
  };
  const STORAGE_KEY = 'selectedTheme';
  function applyTheme(name) {
    const root = document.documentElement;
    const vars = THEMES[name] || THEMES.crimson;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    document.body.dataset.theme = name;
    localStorage.setItem(STORAGE_KEY, name);
  }
  function init() {
    const saved = localStorage.getItem(STORAGE_KEY) || 'crimson';
    applyTheme(saved);
    // expose selector UI if needed
    const selector = document.createElement('select');
    selector.id = 'themeSelector';
    Object.keys(THEMES).forEach((t) => {
      const opt = document.createElement('option');
      opt.value = t;
      opt.textContent = t.charAt(0).toUpperCase() + t.slice(1);
      if (t === saved) opt.selected = true;
      selector.appendChild(opt);
    });
    selector.addEventListener('change', (e) => applyTheme(e.target.value));
    // Insert into a container if exists, otherwise prepend to body
    const container = document.querySelector('.navbar') || document.body;
    container.appendChild(selector);
  }
  return { init, applyTheme };
})();
// Auto‑init on load
if (document.readyState !== 'loading') {
  Theme.init();
} else {
  document.addEventListener('DOMContentLoaded', Theme.init);
}
export default Theme;
