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
    var ambientEl = document.querySelector('.ambient');
    var progress = document.getElementById('scroll-progress');
    var timeline = document.getElementById('timeline');
    var timelineFill = document.getElementById('timeline-fill');
    var sections = document.querySelectorAll('main section[id]');
    var navAnchors = document.querySelectorAll('.nav-links a');
    var railDots = document.querySelectorAll('#section-rail [data-rail]');

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
      if (nav) nav.classList.toggle('is-scrolled', y > 24);
      if (ambientEl && !reduceMotion) ambientEl.style.setProperty('--parallax', (y * -0.045).toFixed(1) + 'px');
      if (timeline && timelineFill && !reduceMotion) {
        var rect = timeline.getBoundingClientRect();
        var passed = Math.max(0, Math.min(rect.height, window.innerHeight * 0.62 - rect.top));
        timelineFill.style.height = (rect.height > 0 ? (passed / rect.height) * 100 : 0) + '%';
      }
      var ref = window.innerHeight * 0.35;
      var current = '';
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= ref) current = s.id;
      });
      if (y >= max - 4 && sections.length) current = sections[sections.length - 1].id;
      if (revealItems && showItem && !reduceMotion) {
        revealItems.forEach(function (el) {
          if (el.classList.contains('is-visible')) return;
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.94) showItem(el);
        });
      }
      navAnchors.forEach(function (a) {
        a.classList.toggle('is-active', current !== '' && (a.getAttribute('href') === '#' + current || a.getAttribute('href') === '/#' + current));
      });
      railDots.forEach(function (dot) {
        dot.classList.toggle('is-active', dot.getAttribute('data-rail') === current);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    /* ---------- typewriter role entrance ---------- */
    var target = document.querySelector('.type-target');
    if (target && !reduceMotion) {
      var roleText = target.textContent;
      var char = 0;
      target.textContent = '';
      function tick() {
        char++;
        target.textContent = roleText.slice(0, char);
        if (char < roleText.length) setTimeout(tick, 58);
      }
      setTimeout(tick, 420);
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

    /* ---------- cert chip stagger ---------- */
    document.querySelectorAll('.cert-row .cert-chip').forEach(function (chip, i) {
      chip.style.setProperty('--chip-delay', Math.min(i * 30, 300) + 'ms');
    });

    /* ---------- 3d card tilt, portrait parallax & cursor reticle ---------- */
    var pointer = { x: -9999, y: -9999 };
    if (finePointer && !reduceMotion) {
      document.querySelectorAll('.project-card').forEach(function (card) {
        card.addEventListener('pointerenter', function () { card.classList.add('is-tilting'); });
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width;
          var py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--cx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--cy', (e.clientY - r.top) + 'px');
          card.style.setProperty('--rx', ((0.5 - py) * 5.5).toFixed(2) + 'deg');
          card.style.setProperty('--ry', ((px - 0.5) * 6.5).toFixed(2) + 'deg');
        });
        card.addEventListener('pointerleave', function () {
          card.classList.remove('is-tilting');
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      });

      var stage = document.getElementById('portrait-stage');
      if (stage) {
        stage.addEventListener('pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          stage.style.setProperty('--tilt-y', (px * 8).toFixed(2) + 'deg');
          stage.style.setProperty('--tilt-x', (-py * 8).toFixed(2) + 'deg');
        });
        stage.addEventListener('pointerleave', function () {
          stage.style.setProperty('--tilt-x', '0deg');
          stage.style.setProperty('--tilt-y', '0deg');
        });
      }
    }

    /* ---------- ambient cursor glow & tracking reticle ---------- */
    var glow = document.getElementById('cursor-glow');
    var reticle = document.getElementById('cursor-reticle');
    if (finePointer && ambientEl && glow && !reduceMotion) {
      var mx = 0, my = 0, rx = -200, ry = -200, queued = false, reticleRaf = null;
      function followReticle() {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        if (reticle) reticle.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, ' + ry.toFixed(1) + 'px, 0) translate(-50%, -50%)';
        if (Math.abs(mx - rx) > 0.4 || Math.abs(my - ry) > 0.4) reticleRaf = requestAnimationFrame(followReticle);
        else reticleRaf = null;
      }
      window.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        pointer.x = mx; pointer.y = my;
        if (!glow.classList.contains('active')) glow.classList.add('active');
        if (reticle && !reticle.classList.contains('active')) {
          rx = mx; ry = my;
          reticle.classList.add('active');
        }
        if (!reticleRaf) reticleRaf = requestAnimationFrame(followReticle);
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          ambientEl.style.setProperty('--mx', mx + 'px');
          ambientEl.style.setProperty('--my', my + 'px');
          queued = false;
        });
      }, { passive: true });
      document.addEventListener('pointerleave', function () {
        glow.classList.remove('active');
        if (reticle) reticle.classList.remove('active');
      });
    }

    /* ---------- starfield constellation & meteors ---------- */
    var canvas = document.getElementById('ambient-particles');
    if (canvas && !reduceMotion) {
      var ctx = canvas.getContext('2d');
      if (ctx) {
        var W = 0, H = 0, dpr = 1, dots = [], meteors = [], raf = null, visible = true;
        var meteorClock = 120;
        var resize = function () {
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = window.innerWidth; H = window.innerHeight;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          var count = Math.max(20, Math.min(46, Math.round((W * H) / 32000)));
          dots = [];
          for (var i = 0; i < count; i++) {
            dots.push({
              x: Math.random() * W, y: Math.random() * H,
              vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
              r: Math.random() * 1.3 + 0.45,
              twinkle: Math.random() * Math.PI * 2,
              depth: Math.random() * 0.6 + 0.4
            });
          }
        };
        var draw = function () {
          if (!visible || document.hidden) { raf = null; return; }
          ctx.clearRect(0, 0, W, H);
          var scrollShift = (window.scrollY || 0) * 0.035;
          for (var i = 0; i < dots.length; i++) {
            var a = dots[i];
            a.x += a.vx; a.y += a.vy;
            if (a.x < 0 || a.x > W) a.vx *= -1;
            if (a.y < 0 || a.y > H) a.vy *= -1;
            a.twinkle += 0.014;
            var py = ((a.y - scrollShift * a.depth) % H + H) % H;
            var alpha = 0.25 + 0.28 * (0.5 + 0.5 * Math.sin(a.twinkle));
            var near = false;
            if (pointer.x > -1000) {
              var pdx = a.x - pointer.x, pdy = py - pointer.y;
              if (pdx * pdx + pdy * pdy < 16000) {
                near = true;
                alpha = Math.min(1, alpha + 0.45);
                ctx.beginPath();
                ctx.moveTo(a.x, py);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.strokeStyle = 'rgba(192, 132, 252, 0.16)';
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
            ctx.beginPath();
            ctx.arc(a.x, py, near ? a.r * 1.5 : a.r, 0, Math.PI * 2);
            ctx.fillStyle = near ? 'rgba(232, 121, 249, ' + alpha.toFixed(3) + ')' : 'rgba(216, 180, 254, ' + alpha.toFixed(3) + ')';
            ctx.fill();
            for (var j = i + 1; j < dots.length; j++) {
              var b = dots[j];
              var by = ((b.y - scrollShift * b.depth) % H + H) % H;
              var dx = a.x - b.x, dy = py - by;
              var dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 118) {
                ctx.beginPath();
                ctx.moveTo(a.x, py);
                ctx.lineTo(b.x, by);
                ctx.strokeStyle = 'rgba(167, 139, 250, ' + (0.085 * (1 - dist / 118)).toFixed(3) + ')';
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
          if (--meteorClock <= 0) {
            meteorClock = 210 + Math.floor(Math.random() * 260);
            meteors.push({
              x: Math.random() * W * 0.75,
              y: Math.random() * H * 0.45,
              vx: 5.5 + Math.random() * 3.5,
              vy: 1.8 + Math.random() * 1.6,
              life: 1
            });
          }
          for (var m = meteors.length - 1; m >= 0; m--) {
            var s = meteors[m];
            s.x += s.vx; s.y += s.vy; s.life -= 0.014;
            if (s.life <= 0 || s.x > W + 80 || s.y > H + 80) { meteors.splice(m, 1); continue; }
            var tail = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
            tail.addColorStop(0, 'rgba(232, 121, 249, ' + (0.85 * s.life).toFixed(3) + ')');
            tail.addColorStop(1, 'rgba(167, 139, 250, 0)');
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
            ctx.strokeStyle = tail;
            ctx.lineWidth = 1.4;
            ctx.stroke();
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

    onScroll();
  });
})();
