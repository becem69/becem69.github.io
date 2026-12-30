(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    /* ---------- mobile nav ---------- */
    var toggle = document.querySelector('.nav-toggle');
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

    /* ---------- scroll progress, nav state, timeline conduit ---------- */
    var nav = document.getElementById('site-nav');
    var progress = document.getElementById('scroll-progress');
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
        if (timeline && timelineFill && !reduceMotion) {
          var rect = timeline.getBoundingClientRect();
          var passed = Math.max(0, Math.min(rect.height, window.innerHeight * 0.62 - rect.top));
          timelineFill.style.height = (rect.height > 0 ? (passed / rect.height) * 100 : 0) + '%';
        }
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    /* ---------- active section tracking ---------- */
    var sections = document.querySelectorAll('main section[id]');
    var navAnchors = document.querySelectorAll('.nav-links a');
    if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var hash = '#' + entry.target.id;
          navAnchors.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === hash || a.getAttribute('href') === '/' + hash);
          });
        });
      }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
      sections.forEach(function (s) { sectionObserver.observe(s); });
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
      setTimeout(tick, 700);
    }

    /* ---------- scroll reveal with stagger ---------- */
    var revealItems = document.querySelectorAll('[data-reveal]');
    var showItem = function (el) {
      el.classList.add('is-visible');
      if (el.classList.contains('tl-item')) el.classList.add('is-visible');
    };
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(showItem);
    } else {
      revealItems.forEach(function (el) {
        var parent = el.parentElement;
        if (parent && (parent.classList.contains('project-grid') || parent.classList.contains('lab-grid'))) {
          var siblings = Array.prototype.slice.call(parent.children).filter(function (c) { return c.hasAttribute('data-reveal'); });
          el.style.setProperty('--reveal-delay', (siblings.indexOf(el) % 3 * 65) + 'ms');
        }
      });
      var revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            showItem(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
      revealItems.forEach(function (el) { revealObserver.observe(el); });
    }

    /* ---------- telemetry stat counters ---------- */
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
      var runCounter = function (el) {
        var goal = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduceMotion || isNaN(goal)) { el.textContent = goal + suffix; return; }
        var start = performance.now();
        var duration = 1300;
        function frame(now) {
          var t = Math.min(1, (now - start) / duration);
          el.textContent = Math.round(goal * (1 - Math.pow(1 - t, 3))) + suffix;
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

    /* ---------- card pointer spotlight ---------- */
    if (finePointer && !reduceMotion) {
      document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
        });
      });
    }

    /* ---------- ambient cursor glow ---------- */
    var ambient = document.querySelector('.ambient');
    var glow = document.getElementById('cursor-glow');
    if (finePointer && ambient && glow && !reduceMotion) {
      var mx = 0, my = 0, queued = false;
      window.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (!glow.classList.contains('active')) glow.classList.add('active');
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          ambient.style.setProperty('--mx', mx + 'px');
          ambient.style.setProperty('--my', my + 'px');
          queued = false;
        });
      }, { passive: true });
      document.addEventListener('pointerleave', function () { glow.classList.remove('active'); });
    }

    /* ---------- starfield constellation ---------- */
    var canvas = document.getElementById('ambient-particles');
    if (canvas && !reduceMotion) {
      var ctx = canvas.getContext('2d');
      if (ctx) {
        var W = 0, H = 0, dpr = 1, dots = [], raf = null, visible = true;
        var resize = function () {
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = window.innerWidth; H = window.innerHeight;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          var count = Math.max(16, Math.min(40, Math.round((W * H) / 38000)));
          dots = [];
          for (var i = 0; i < count; i++) {
            dots.push({
              x: Math.random() * W, y: Math.random() * H,
              vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
              r: Math.random() * 1.15 + 0.45,
              twinkle: Math.random() * Math.PI * 2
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
            a.twinkle += 0.012;
            var alpha = 0.28 + 0.24 * (0.5 + 0.5 * Math.sin(a.twinkle));
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(216, 180, 254, ' + alpha.toFixed(3) + ')';
            ctx.fill();
            for (var j = i + 1; j < dots.length; j++) {
              var b = dots[j];
              var dx = a.x - b.x, dy = a.y - b.y;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 115) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = 'rgba(167, 139, 250, ' + (0.085 * (1 - dist / 115)).toFixed(3) + ')';
                ctx.lineWidth = 0.6;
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
