(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ready = function (fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  };

  ready(function () {
    var toastTimer = null;

    function toast(message) {
      var el = document.getElementById('toast');
      if (!el) return;
      el.textContent = message;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
    }

    /* ---------- mobile navigation ---------- */
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    if (toggle && links) {
      var closeMenu = function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      };
      toggle.addEventListener('click', function () {
        var open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
      document.addEventListener('click', function (e) {
        if (links.classList.contains('open') && !links.contains(e.target) && !toggle.contains(e.target)) closeMenu();
      });
    }

    /* ---------- scroll progress, nav state, to-top ---------- */
    var nav = document.getElementById('site-nav');
    var progress = document.getElementById('scroll-progress');
    var toTop = document.getElementById('to-top');
    var timeline = document.getElementById('timeline');
    var timelineFill = document.getElementById('timeline-fill');
    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || document.documentElement.scrollTop;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress) progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
        if (nav) nav.classList.toggle('is-scrolled', y > 24);
        if (toTop) toTop.classList.toggle('is-visible', y > 500);

        if (timeline && timelineFill && !reduceMotion) {
          var rect = timeline.getBoundingClientRect();
          var total = rect.height;
          var passed = Math.max(0, Math.min(total, window.innerHeight * 0.62 - rect.top));
          timelineFill.style.height = (total > 0 ? (passed / total) * 100 : 0) + '%';
        }
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }

    /* ---------- active section tracking ---------- */
    var sections = document.querySelectorAll('main section[id]');
    var navAnchors = document.querySelectorAll('.nav-links a[data-nav]');
    if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navAnchors.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('data-nav') === id);
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
      sections.forEach(function (s) { sectionObserver.observe(s); });
    }

    /* ---------- scroll reveal with gentle stagger ---------- */
    var revealItems = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      revealItems.forEach(function (el) {
        var parent = el.parentElement;
        if (parent && (parent.classList.contains('project-grid') || parent.classList.contains('cert-grid') || parent.classList.contains('lab-grid'))) {
          var siblings = Array.prototype.slice.call(parent.children).filter(function (c) { return c.hasAttribute('data-reveal'); });
          var idx = siblings.indexOf(el) % 4;
          el.style.setProperty('--reveal-delay', (idx * 70) + 'ms');
        }
      });
      var revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      revealItems.forEach(function (el) { revealObserver.observe(el); });
    }

    /* ---------- typewriter role rotation ---------- */
    var target = document.querySelector('.type-target');
    if (target && !reduceMotion) {
      var roles = ['Cybersecurity Developer', 'Reverse Engineer', 'Secure Software Builder', 'CTF Player'];
      var idx = 0, char = 0, deleting = false;
      function tick() {
        var word = roles[idx];
        if (!deleting) {
          char++;
          target.textContent = word.slice(0, char);
          if (char === word.length) { deleting = true; setTimeout(tick, 1700); return; }
        } else {
          char--;
          target.textContent = word.slice(0, char);
          if (char === 0) { deleting = false; idx = (idx + 1) % roles.length; }
        }
        setTimeout(tick, deleting ? 34 : 62);
      }
      setTimeout(tick, 500);
    }

    /* ---------- animated stat counters ---------- */
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
      var runCounter = function (el) {
        var goal = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduceMotion || isNaN(goal)) {
          el.textContent = goal + suffix;
          return;
        }
        var start = performance.now();
        var duration = 1300;
        function frame(now) {
          var t = Math.min(1, (now - start) / duration);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(goal * eased) + suffix;
          if (t < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      };
      if (reduceMotion || !('IntersectionObserver' in window)) {
        counters.forEach(runCounter);
      } else {
        var counterObserver = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
          });
        }, { threshold: 0.4 });
        counters.forEach(function (el) { counterObserver.observe(el); });
      }
    }

    /* ---------- project filtering and search ---------- */
    var grid = document.getElementById('project-grid');
    var searchInput = document.getElementById('project-search');
    var filterButtons = document.querySelectorAll('.filter-btn');
    var emptyMsg = document.getElementById('project-empty');
    if (grid) {
      var cards = Array.prototype.slice.call(grid.querySelectorAll('.project-card'));
      var currentFilter = 'all';
      function applyFilters() {
        var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        var visible = 0;
        cards.forEach(function (card) {
          var cat = card.getAttribute('data-category') || '';
          var featured = card.getAttribute('data-featured') === 'true';
          var text = card.getAttribute('data-search') || '';
          var catMatch = currentFilter === 'all' ||
            (currentFilter === 'featured' ? featured : cat === currentFilter);
          var textMatch = !query || text.indexOf(query) !== -1;
          var show = catMatch && textMatch;
          card.classList.toggle('is-hidden', !show);
          if (show) { card.classList.add('is-visible'); visible++; }
        });
        if (emptyMsg) emptyMsg.hidden = visible !== 0;
      }
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          currentFilter = btn.getAttribute('data-filter') || 'all';
          applyFilters();
        });
      });
      if (searchInput) searchInput.addEventListener('input', applyFilters);
    }

    /* ---------- card spotlight and magnetic buttons ---------- */
    if (finePointer && !reduceMotion) {
      document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
        });
      });
      document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) * 0.12;
          var dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
          btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
        });
        btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
      });
    }

    /* ---------- cursor ambient glow ---------- */
    var ambient = document.querySelector('.ambient');
    var glow = document.getElementById('cursor-glow');
    if (finePointer && ambient && glow && !reduceMotion) {
      var mx = 0, my = 0, glowQueued = false;
      window.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (!glow.classList.contains('active')) glow.classList.add('active');
        if (glowQueued) return;
        glowQueued = true;
        requestAnimationFrame(function () {
          ambient.style.setProperty('--mx', mx + 'px');
          ambient.style.setProperty('--my', my + 'px');
          glowQueued = false;
        });
      }, { passive: true });
      document.addEventListener('pointerleave', function () { glow.classList.remove('active'); });
    }

    /* ---------- copy email ---------- */
    var copyBtn = document.querySelector('[data-copy]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var value = copyBtn.getAttribute('data-copy') || '';
        var done = function () { toast('Email copied to clipboard'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done).catch(function () {
            toast('Copy failed, use the email link instead');
          });
        } else {
          var input = document.createElement('textarea');
          input.value = value;
          input.style.position = 'fixed';
          input.style.opacity = '0';
          document.body.appendChild(input);
          input.select();
          try { document.execCommand('copy'); done(); } catch (err) { toast('Copy failed'); }
          document.body.removeChild(input);
        }
      });
    }

    /* ---------- ambient particle constellation ---------- */
    var canvas = document.getElementById('ambient-particles');
    if (canvas && !reduceMotion) {
      var ctx = canvas.getContext('2d');
      if (ctx) {
        var W = 0, H = 0, dpr = 1, dots = [], raf = null, visible = true;
        var resize = function () {
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = window.innerWidth;
          H = window.innerHeight;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          var count = Math.max(18, Math.min(54, Math.round((W * H) / 28000)));
          dots = [];
          for (var i = 0; i < count; i++) {
            dots.push({
              x: Math.random() * W,
              y: Math.random() * H,
              vx: (Math.random() - 0.5) * 0.22,
              vy: (Math.random() - 0.5) * 0.22,
              r: Math.random() * 1.4 + 0.6
            });
          }
        };
        var draw = function () {
          if (!visible || document.hidden) { raf = null; return; }
          ctx.clearRect(0, 0, W, H);
          for (var i = 0; i < dots.length; i++) {
            var a = dots[i];
            a.x += a.vx; a.y += a.vy;
            if (a.x < 0 || a.x > W) a.vx *= -1;
            if (a.y < 0 || a.y > H) a.vy *= -1;
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(192, 132, 252, 0.45)';
            ctx.fill();
            for (var j = i + 1; j < dots.length; j++) {
              var b = dots[j];
              var dx = a.x - b.x, dy = a.y - b.y;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 135) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = 'rgba(167, 139, 250, ' + (0.12 * (1 - dist / 135)).toFixed(3) + ')';
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
          raf = requestAnimationFrame(draw);
        };
        resize();
        raf = requestAnimationFrame(draw);
        var resizeTimer = null;
        window.addEventListener('resize', function () {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(resize, 180);
        });
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden && visible && !raf) raf = requestAnimationFrame(draw);
        });
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            if (visible && !raf) raf = requestAnimationFrame(draw);
          }).observe(canvas);
        }
      }
    }
  });
})();
