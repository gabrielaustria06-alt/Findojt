/* FindOJT motion layer: visual effects only. No app data is changed here. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ink = {};
  var lastPop = '';
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* sliding highlight behind the active menu item (remembers where it was between pages) */
  function placeInk(nav) {
    var item = nav.querySelector('.nav-item[aria-expanded="true"]') || nav.querySelector('.nav-item[aria-current="page"]');
    var el = nav.querySelector(':scope > .nav-ink');
    var fresh = !el;
    if (fresh) {
      if (!nav.firstElementChild) return;
      el = document.createElement('span');
      el.className = 'nav-ink';
      el.setAttribute('aria-hidden', 'true');
      nav.appendChild(el);
      nav.classList.add('has-ink');
    }
    if (!item) { el.style.opacity = '0'; return; }
    var x = 0, y = 0, n = item;
    while (n && n !== nav) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    var to = { x: x, y: y, w: item.offsetWidth, h: item.offsetHeight };
    function set(p) { el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)'; el.style.width = p.w + 'px'; el.style.height = p.h + 'px'; }
    if (fresh) {
      el.style.transition = 'none';
      set(ink[nav.id] || to);
      void el.offsetWidth;
      el.style.transition = '';
    }
    el.style.opacity = '1';
    set(to);
    ink[nav.id] = to;
  }

  function countUp(el) {
    el.dataset.counted = '1';
    var end = parseInt(el.textContent, 10);
    if (reduce || !end || String(end) !== el.textContent.trim()) return;
    var t0 = null;
    el.textContent = '0';
    requestAnimationFrame(function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / 900);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    });
  }

  /* reveal sections as they scroll into view */
  var io = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver(function (list) {
    list.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      io.unobserve(el);
      el.classList.add('rv-in');
      setTimeout(function () { el.classList.remove('rv', 'rv-on', 'rv-in'); }, 750);
    });
  }, { rootMargin: '0px 0px -30px 0px' }) : null;
  function reveal(el) {
    el.dataset.rv = '1';
    if (!io || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('rv');
    void el.offsetWidth;
    el.classList.add('rv-on');
    io.observe(el);
  }

  function profileMeter(form) {
    var head = form.querySelector('.pf-head');
    var m = document.createElement('div');
    m.className = 'meter';
    m.innerHTML = '<div class="meter-top"><span>Profile completeness</span><span class="meter-n"></span></div><div class="meter-bar"><i></i></div>';
    head.appendChild(m);
    var ids = ['p-name', 'p-phone', 'p-contact', 'p-address', 'p-school', 'p-course', 'p-hours', 'p-summary', 'p-skills'];
    function upd() {
      var done = ids.filter(function (id) { var f = form.querySelector('#' + id); return f && f.value.trim(); }).length;
      if (form.querySelector('#pf-avatar img')) done++;
      var pct = Math.round(done / (ids.length + 1) * 100);
      m.querySelector('.meter-n').textContent = pct + '%';
      m.querySelector('i').style.width = pct + '%';
    }
    form.addEventListener('input', upd);
    new MutationObserver(upd).observe(form.querySelector('#pf-avatar'), { childList: true });
    setTimeout(upd, 120);
  }

  function strength(input) {
    input.dataset.meter = '1';
    var field = input.closest('.field');
    var box = document.createElement('div');
    box.className = 'strength';
    box.innerHTML = '<i></i><i></i><i></i><i></i><small></small>';
    box.setAttribute('aria-live', 'polite');
    field.appendChild(box);
    field.classList.add('has-meter');
    function upd() {
      var v = input.value, s = 0;
      if (v.length >= 6) s++;
      if (v.length >= 10) s++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
      if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) s++;
      if (v && !s) s = 1;
      if (v.length < 6) s = Math.min(s, 1);
      var color = ['', '#c0463d', '#d18a14', '#4b86c9', '#2f8f57'][s];
      all('i', box).forEach(function (b, i) { b.style.background = i < s ? color : ''; });
      box.querySelector('small').textContent = ['', 'Weak', 'Fair', 'Good', 'Strong'][s];
    }
    input.addEventListener('input', upd);
    upd();
  }

  function enhance() {
    queued = false;
    all('.desk-nav').forEach(placeInk);
    var pop = document.querySelector('.pop');
    var label = pop ? pop.getAttribute('aria-label') : '';
    if (pop && !pop.dataset.seen) { pop.dataset.seen = '1'; if (label === lastPop) pop.classList.add('still'); }
    lastPop = label;
    all('.stat strong, .ap-stat strong, .hs strong').forEach(function (el) { if (!el.dataset.counted) countUp(el); });
    all('.fsec, .pf-sec, .cp-sec, .cp-box, .fv-panel').forEach(function (el) { if (!el.dataset.rv && !el.closest('.overlay')) reveal(el); });
    var form = document.querySelector('#profile-form');
    if (form && !form.dataset.meter) { form.dataset.meter = '1'; profileMeter(form); }
    var tab = document.querySelector('#tab-register');
    all('#fg-pass').concat(tab && tab.getAttribute('aria-selected') === 'true' ? all('#auth-pass') : []).forEach(function (i) { if (!i.dataset.meter) strength(i); });
    var sc = document.querySelector('.overlay:not(.closing) #dlg-scroll');
    if (sc && !sc.dataset.bar) {
      sc.dataset.bar = '1';
      var foot = sc.parentNode.querySelector('.dlg-foot');
      var bar = document.createElement('div');
      bar.className = 'read-bar';
      bar.innerHTML = '<i></i>';
      foot.insertBefore(bar, foot.firstChild);
      var upd = function () {
        var max = sc.scrollHeight - sc.clientHeight;
        bar.firstChild.style.transform = 'scaleX(' + (max > 12 ? Math.min(1, sc.scrollTop / (max - 12)) : 1) + ')';
      };
      sc.addEventListener('scroll', upd, { passive: true });
      setTimeout(upd, 80);
    }
    onScroll();
  }
  var queued = false;
  new MutationObserver(function () { if (!queued) { queued = true; requestAnimationFrame(enhance); } })
    .observe(document.body, { childList: true, subtree: true });

  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&uarr;';
  topBtn.onclick = function (e) { e.stopPropagation(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); };
  document.body.appendChild(topBtn);
  function onScroll() {
    var y = window.scrollY, head = document.querySelector('.top');
    topBtn.classList.toggle('show', y > 420 && !document.querySelector('.pf-foot'));
    if (!head) return;
    /* two thresholds so the shrinking header cannot flicker */
    if (y > 40) head.classList.add('scrolled'); else if (y < 4) head.classList.remove('scrolled');
    var max = document.documentElement.scrollHeight - window.innerHeight;
    head.style.setProperty('--sp', max > 0 ? Math.min(1, y / max) : 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { all('.desk-nav').forEach(placeInk); });
  if (document.fonts) document.fonts.ready.then(function () { all('.desk-nav').forEach(placeInk); });

  /* cursor glow on job cards */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.job');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });

  /* tap ripple */
  document.addEventListener('pointerdown', function (e) {
    if (reduce || !e.target.closest) return;
    var b = e.target.closest('.btn-main, .see-more, .apply, .chat-send, .fv-primary, .cat');
    if (!b || b.disabled) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'ripple';
    s.setAttribute('aria-hidden', 'true');
    s.style.left = ((e.clientX - r.left) / r.width * 100) + '%';
    s.style.top = ((e.clientY - r.top) / r.height * 100) + '%';
    b.appendChild(s);
    setTimeout(function () { s.remove(); }, 700);
  });

  /* press "/" to jump to search */
  document.addEventListener('keydown', function (e) {
    var q = document.querySelector('#q'), t = e.target;
    if (e.key !== '/' || !q || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || document.querySelector('.overlay, .chat-wrap')) return;
    e.preventDefault();
    q.focus();
  });
    document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var d = document.querySelector('.overlay:not(.closing) .dialog');
    if (!d) return;
    var f = all('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', d).filter(function (el) { return el.offsetParent; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  enhance();
})();
