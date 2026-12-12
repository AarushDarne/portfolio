(function () {
  var root = document.documentElement;
  var themeToggle = document.querySelector('.theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function readStoredTheme() {
    try {
      var saved = localStorage.getItem('theme');
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function storeTheme(value) {
    try {
      localStorage.setItem('theme', value);
    } catch (error) {}
  }

  function applyTheme(value, persist) {
    root.dataset.theme = value;
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeColor) {
      themeColor.setAttribute('content', value === 'dark' ? '#0c1420' : '#f3eee3');
    }
    if (persist) {
      storeTheme(value);
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  var systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (event) {
    if (!readStoredTheme()) {
      applyTheme(event.matches ? 'dark' : 'light', false);
    }
  };
  if (typeof systemQuery.addEventListener === 'function') {
    systemQuery.addEventListener('change', onSystemChange);
  } else if (typeof systemQuery.addListener === 'function') {
    systemQuery.addListener(onSystemChange);
  }

  /* ---------- small-screen menu ---------- */

  var nav = document.getElementById('site-nav');
  var navToggle = document.querySelector('.nav-toggle');

  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.matchMedia('(min-width: 761px)').addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }
})();
