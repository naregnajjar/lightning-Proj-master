(function(){
  'use strict';

  const STORAGE_KEY = 'site-theme';

  function applyTheme(theme){
    const t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-bs-theme', t);
    // Update toggle label if present
    const btn = document.getElementById('themeToggle');
    if (btn){
      btn.innerText = t === 'dark' ? 'Light' : 'Dark';
      btn.classList.toggle('btn-outline-light', t === 'dark');
      btn.classList.toggle('btn-outline-dark', t !== 'dark');
      btn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      btn.setAttribute('title', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function getStoredTheme(){
    try { return localStorage.getItem(STORAGE_KEY) || 'light'; } catch { return 'light'; }
  }
  function setStoredTheme(theme){
    try { localStorage.setItem(STORAGE_KEY, theme); } catch {}
  }

  function init(){
    // Respect stored theme
    applyTheme(getStoredTheme());

    // Wire toggle if present
    const btn = document.getElementById('themeToggle');
    if (btn){
      btn.addEventListener('click', function(){
        const current = document.documentElement.getAttribute('data-bs-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        setStoredTheme(next);
        applyTheme(next);
      });
    }
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
