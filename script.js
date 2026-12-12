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

  /* ---------- placeholder content ---------- */

  var site = window.SITE;

  function node(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function anchor(href, text, className, placeholder) {
    var link = node('a', className, text);
    link.href = href ? href : '#';
    if (!href) link.dataset.placeholder = placeholder;
    return link;
  }

  function renderRecent(data) {
    var list = document.querySelector('.recent-list');
    if (!list) return;
    list.textContent = '';
    data.forEach(function (item) {
      var row = node('li', 'recent-row');
      var link = anchor(item.href, '', null, 'recent link URL');
      link.appendChild(node('span', 'r-kind', item.kind));
      link.appendChild(node('span', 'r-title', item.title));
      link.appendChild(node('span', 'r-date', item.meta));
      row.appendChild(link);
      list.appendChild(row);
    });
  }

  function renderProjects(data) {
    var list = document.querySelector('.projects');
    if (!list) return;
    list.textContent = '';
    data.forEach(function (project, index) {
      var item = node('li', 'project');
      var number = node('p', 'p-index', String(index + 1).padStart(2, '0'));
      number.setAttribute('aria-hidden', 'true');

      var main = node('div', 'p-main');
      main.appendChild(node('h2', null, project.name));
      main.appendChild(node('p', 'p-desc', project.description));
      if (project.note) main.appendChild(node('p', 'p-note', project.note));

      var meta = node('div', 'p-meta');
      meta.appendChild(node('span', null, project.stack));
      meta.appendChild(node('span', null, project.year));
      meta.appendChild(anchor(project.caseStudy, 'Case study', null, 'case study URL'));

      item.appendChild(number);
      item.appendChild(main);
      item.appendChild(meta);
      list.appendChild(item);
    });
  }

  function renderWriteUps(data) {
    var lead = document.querySelector('.lead-piece');
    if (lead && data.lead) {
      lead.textContent = '';
      var meta = node('p', 'meta');
      meta.appendChild(document.createTextNode(data.lead.date + ' '));
      var dot = node('span', null, '·');
      dot.setAttribute('aria-hidden', 'true');
      meta.appendChild(dot);
      meta.appendChild(document.createTextNode(' ' + data.lead.readTime));
      lead.appendChild(meta);

      var title = node('h2', 'lead-title');
      title.appendChild(anchor(data.lead.url, data.lead.title, null, 'write-up URL'));
      lead.appendChild(title);
      lead.appendChild(node('p', 'lead-desc', data.lead.description));
      lead.appendChild(anchor(data.lead.url, 'Read the write-up', 'quiet-link lead-link', 'write-up URL'));
    }

    var list = document.querySelector('.pieces');
    if (!list || !data.more) return;
    list.textContent = '';
    data.more.forEach(function (item) {
      var row = node('li', 'piece');
      var date = node('time', 'piece-date', item.date);
      if (item.datetime) date.setAttribute('datetime', item.datetime);

      var main = node('div', 'piece-main');
      var title = node('h3', 'piece-title');
      title.appendChild(anchor(item.url, item.title, null, 'write-up URL'));
      main.appendChild(title);
      main.appendChild(node('p', 'piece-desc', item.description));

      row.appendChild(date);
      row.appendChild(main);
      row.appendChild(node('span', 'piece-time', item.readTime));
      list.appendChild(row);
    });
  }

  function renderContact(data) {
    if (data.email) {
      document.querySelectorAll('a[data-email]').forEach(function (link) {
        link.href = 'mailto:' + data.email;
        link.textContent = data.email;
      });
    }

    document.querySelectorAll('a[data-social]').forEach(function (link) {
      var url = data.socials && data.socials[link.dataset.social];
      if (url) {
        link.href = url;
        delete link.dataset.placeholder;
      }
    });
  }

  if (site) {
    if (site.recent) renderRecent(site.recent);
    if (site.projects) renderProjects(site.projects);
    if (site.writeUps) renderWriteUps(site.writeUps);
    renderContact(site);
  }
})();
