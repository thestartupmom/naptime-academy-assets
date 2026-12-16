/* My Books course home (dashboard only). Source: my-books-course/home/. The words live in the Kajabi text blocks. */
(function () {
  if (!/^\/products\/[^\/]+\/?$/.test(location.pathname)) return;
  var root = document.documentElement;
  root.classList.add('ssk-dash');
  var KEY = 'my_books_steps', saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  function pid(a) { var m = (a.getAttribute('href') || '').match(/\/posts\/(\d+)/); return m ? m[1] : ''; }

  function run() {
    var w = $('.dashboard-welcome');
    if (!w) return;
    $$('.dashboard-text').forEach(function (b) { if ($('.mb-demo,.mb-list,.ssk-help', b)) b.classList.add('ssk-bare'); });

    /* Kajabi's own lesson list: the real links (so a renamed course never breaks ours) and what is marked complete */
    var live = {};
    $$('.product-outline-post').forEach(function (a) {
      var id = pid(a), ic = $('.progress-icon', a);
      if (id) live[id] = { href: a.getAttribute('href'), done: !!(ic && ic.classList.contains('progress-icon-100')) };
    });
    $$('.mb-list a, .ssk-help a').forEach(function (a) { var l = live[pid(a)]; if (l) a.setAttribute('href', l.href); });

    /* hero */
    var t = $('.dashboard-welcome-title', w);
    if (t) {
      var name = [].slice.call(t.childNodes).filter(function (n) { return n.nodeType === 3; }).map(function (n) { return n.data; }).join(' ').trim();
      name = /@/.test(name) ? '' : (name.split(/\s+/)[0] || '');
      t.textContent = name ? 'Welcome, ' : 'Welcome ';
      var em = document.createElement('em');
      em.textContent = name ? name + '.' : 'in.';
      t.appendChild(em);
    }
    var body = $('.media-body', w), btn = $('.dashboard-welcome-btn', w), sub = $('.dashboard-welcome-subtitle', w), media = $('.media', w);
    var next = document.createElement('span');
    next.className = 'ssk-next';
    if (sub) sub.appendChild(next);
    if (btn && body && btn.parentNode !== body) body.appendChild(btn);
    if (media && !$('.mb-card', w)) {
      var card = document.createElement('aside');
      card.className = 'ssk-idea mb-card';
      card.innerHTML = '<img src="https://cdn.jsdelivr.net/gh/thestartupmom/naptime-academy-assets@cccf5a0c38002cdd92528730a2b667cfa0a949c2/my-books/dash/chart.webp" width="1746" height="1089" alt="The money in and out chart from My Books">';
      media.appendChild(card);
    }

    /* checklist */
    var rows = $$('.mb-list li');
    if (!rows.length) return;
    function isDone(li) { var v = saved[li._id]; return v === undefined ? !!(live[li._id] && live[li._id].done) : !!v; }
    function draw() {
      var count = 0, up = null;
      rows.forEach(function (li) {
        var y = isDone(li);
        if (y) count++; else if (!up) up = li;
        li.classList.toggle('done', y);
        $('button', li).setAttribute('aria-pressed', y);
      });
      var a = $('a', up || rows[4]);
      if (btn) { btn.setAttribute('href', a.getAttribute('href')); btn.textContent = !up ? 'Add your statements' : count ? 'Keep going' : 'Start here'; }
      next.textContent = up ? (count ? 'Next up: ' : 'First up: ') : 'Your first month is ';
      var b = document.createElement('b');
      b.textContent = up ? a.textContent.trim() : 'done';
      next.appendChild(b);
    }
    rows.forEach(function (li) {
      var a = $('a', li), b = document.createElement('button');
      li._id = pid(a);
      b.type = 'button';
      b.setAttribute('aria-label', a.textContent.trim() + ': mark it done');
      b.onclick = function () { saved[li._id] = isDone(li) ? 0 : 1; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} draw(); };
      li.insertBefore(b, li.firstChild);
    });
    draw();
  }
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
})();
