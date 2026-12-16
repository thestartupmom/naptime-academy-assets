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
      card.innerHTML = '<svg class="mb-chart" viewBox="0 0 600 372" role="img" aria-label="Money in and out, August to December. Money in is higher than money out every month."><rect x="484" y="84" width="101" height="272" rx="10" fill="#faf5e6"/><text x="22" y="40" class="t">Money in and out</text><rect x="448" y="28" width="12" height="12" rx="3" fill="#4d3b2d"/><text x="467" y="39">In</text><rect x="508" y="28" width="12" height="12" rx="3" fill="#d8c286"/><text x="527" y="39">Out</text><line x1="62" x2="588" y1="92" y2="92"/><text x="22" y="97">$4k</text><line x1="62" x2="588" y1="204" y2="204"/><text x="22" y="209">$2k</text><line x1="62" x2="588" y1="316" y2="316"/><text x="22" y="321">$0</text><path class="b" style="animation-delay:150ms" fill="#4d3b2d" d="M74 316v-124.2q0-5 5-5h28q5 0 5 5v124.2z"/><path class="b" style="animation-delay:195ms" fill="#d8c286" d="M117 316v-69q0-5 5-5h28q5 0 5 5v69z"/><text x="114.5" y="343" text-anchor="middle">Aug</text><path class="b" style="animation-delay:240ms" fill="#4d3b2d" d="M179 316v-148.3q0-5 5-5h28q5 0 5 5v148.3z"/><path class="b" style="animation-delay:285ms" fill="#d8c286" d="M222 316v-77.1q0-5 5-5h28q5 0 5 5v77.1z"/><text x="219.5" y="343" text-anchor="middle">Sep</text><path class="b" style="animation-delay:330ms" fill="#4d3b2d" d="M284 316v-184.6q0-5 5-5h28q5 0 5 5v184.6z"/><path class="b" style="animation-delay:375ms" fill="#d8c286" d="M327 316v-84.7q0-5 5-5h28q5 0 5 5v84.7z"/><text x="324.5" y="343" text-anchor="middle">Oct</text><path class="b" style="animation-delay:420ms" fill="#4d3b2d" d="M389 316v-207.9q0-5 5-5h28q5 0 5 5v207.9z"/><path class="b" style="animation-delay:465ms" fill="#d8c286" d="M432 316v-92.8q0-5 5-5h28q5 0 5 5v92.8z"/><text x="429.5" y="343" text-anchor="middle">Nov</text><path class="b" style="animation-delay:510ms" fill="#4d3b2d" d="M494 316v-100.3q0-5 5-5h28q5 0 5 5v100.3z"/><path class="b" style="animation-delay:555ms" fill="#d8c286" d="M537 316v-69.4q0-5 5-5h28q5 0 5 5v69.4z"/><text x="534.5" y="343" text-anchor="middle" class="now">Dec</text></svg>';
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
