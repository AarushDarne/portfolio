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

  function renderPapers(data) {
    var list = document.querySelector('.papers');
    if (!list) return;
    list.textContent = '';
    data.forEach(function (paper) {
      var url = 'https://doi.org/' + paper.doi;
      var item = node('li', 'paper');

      var meta = node('p', 'meta', paper.type + ' ');
      var dot = node('span', null, '·');
      dot.setAttribute('aria-hidden', 'true');
      meta.appendChild(dot);
      meta.appendChild(document.createTextNode(' '));
      var date = node('time', null, paper.date);
      date.setAttribute('datetime', paper.datetime);
      meta.appendChild(date);
      item.appendChild(meta);

      var title = node('h2', 'lead-title');
      title.appendChild(anchor(url, paper.title, null, 'paper URL'));
      item.appendChild(title);
      item.appendChild(node('p', 'paper-authors', paper.authors));
      item.appendChild(node('p', 'lead-desc', paper.summary));
      item.appendChild(anchor(url, 'DOI: ' + paper.doi, 'quiet-link lead-link', 'paper URL'));
      list.appendChild(item);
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

  function parseIssued(value) {
    if (!value) return 0;
    var months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    var parts = String(value).split(' ');
    var month = months[parts[0]];
    var year = parseInt(parts[1], 10);
    if (month === undefined || !year) return 0;
    return year * 100 + month;
  }

  function renderCertifications(data) {
    var list = document.querySelector('[data-certifications]');
    if (!list || !data) return;
    list.textContent = '';
    var items = data.slice().sort(function (a, b) {
      var ap = a.pinned ? 1 : 0;
      var bp = b.pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return parseIssued(b.issued || b.year) - parseIssued(a.issued || a.year);
    });
    items.forEach(function (item) {
      var row = node('li', 'cert-item' + (item.pinned ? ' is-pinned' : ''));
      var main = node('div', 'cert-main');

      var title = node('p', 'cert-name');
      title.textContent = item.name;

      main.appendChild(title);

      var metaParts = [item.issuer];
      if (item.credentialId) metaParts.push('Credential ID: ' + item.credentialId);
      main.appendChild(node('p', 'cert-issuer', metaParts.join(' · ')));

      row.appendChild(main);

      var date = item.issued || item.year || '';
      if (item.expires) date += ' · Expires ' + item.expires;
      var side = node('div', 'cert-side');
      side.appendChild(node('span', 'cert-year', date));
      if (item.url) {
        side.appendChild(anchor(item.url, 'View certificate ↗', 'cert-link', 'certification URL'));
      }
      row.appendChild(side);
      list.appendChild(row);
    });
  }

  function findDetail(data, kind, slug) {
    if (kind === 'project' && data.projects) {
      return data.projects.filter(function (item) { return item.slug === slug; })[0] || null;
    }
    if (kind === 'writeup' && data.writeUps) {
      if (data.writeUps.lead && data.writeUps.lead.slug === slug) return data.writeUps.lead;
      var more = data.writeUps.more || [];
      return more.filter(function (item) { return item.slug === slug; })[0] || null;
    }
    return null;
  }

  function appendInline(parent, text) {
    var urlRe = /(https?:\/\/[^\s]+)/g;
    var last = 0;
    var match;
    while ((match = urlRe.exec(text)) !== null) {
      if (match.index > last) parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      var url = match[1];
      var trailing = '';
      while (/[),.]$/.test(url)) {
        trailing = url.slice(-1) + trailing;
        url = url.slice(0, -1);
      }
      var label = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
      var a = node('a', null, label);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      parent.appendChild(a);
      if (trailing) parent.appendChild(document.createTextNode(trailing));
      last = match.index + match[1].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
    if (!parent.childNodes.length) parent.textContent = text;
  }

  function appendTextWithLinks(parent, text) {
    var boldRe = /\*\*(.+?)\*\*/g;
    var last = 0;
    var match;
    while ((match = boldRe.exec(text)) !== null) {
      if (match.index > last) appendInline(parent, text.slice(last, match.index));
      var strong = node('strong', null, match[1]);
      parent.appendChild(strong);
      last = match.index + match[0].length;
    }
    if (last < text.length) appendInline(parent, text.slice(last));
    if (!parent.childNodes.length) appendInline(parent, text);
  }

  function renderDetail(data) {
    var main = document.querySelector('main[data-detail]');
    if (!main) return;

    var parts = main.dataset.detail.split(':');
    var item = findDetail(data, parts[0], parts[1]);
    if (!item) return;

    var isProject = parts[0] === 'project';

    var meta = main.querySelector('[data-detail-meta]');
    if (meta) {
      meta.textContent = isProject
        ? 'Case study — ' + item.year
        : 'Write-up — ' + item.date + ' · ' + item.readTime;
    }

    var title = main.querySelector('[data-detail-title]');
    if (title) title.textContent = item.name || item.title;

    var lede = main.querySelector('[data-detail-lede]');
    if (lede && item.description) lede.textContent = item.description;

    var facts = main.querySelector('[data-detail-facts]');
    if (facts) {
      facts.textContent = '';
      var rows = isProject
        ? [{ label: 'Stack', value: item.stack }, { label: 'Year', value: item.year }]
        : [{ label: 'Published', value: item.date }, { label: 'Reading time', value: item.readTime }];
      rows.forEach(function (row) {
        var group = node('div');
        group.appendChild(node('dt', null, row.label));
        group.appendChild(node('dd', null, row.value));
        facts.appendChild(group);
      });
    }

    var body = main.querySelector('[data-detail-body]');
    if (!body || !item.sections) return;
    body.textContent = '';
    item.sections.forEach(function (section) {
      var block = node('section');
      if (section.heading) block.appendChild(node('h2', null, section.heading));
      var list = null;
      (section.paragraphs || []).forEach(function (text) {
        var marker = /^(-|\d+\.)\s+/.exec(text);
        if (!marker) {
          list = null;
          var p = node('p');
          appendTextWithLinks(p, text);
          block.appendChild(p);
          return;
        }
        var tag = marker[1] === '-' ? 'ul' : 'ol';
        if (!list || list.tagName.toLowerCase() !== tag) {
          list = node(tag);
          block.appendChild(list);
        }
        var item = node('li');
        appendTextWithLinks(item, text.slice(marker[0].length));
        list.appendChild(item);
      });
      body.appendChild(block);
    });
  }

  if (site) {
    if (site.recent) renderRecent(site.recent);
    if (site.projects) renderProjects(site.projects);
    if (site.writeUps) renderWriteUps(site.writeUps);
    if (site.papers) renderPapers(site.papers);
    if (site.certifications) renderCertifications(site.certifications);
    renderContact(site);
    renderDetail(site);
  }
})();
