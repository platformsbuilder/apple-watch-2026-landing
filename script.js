/* ============================================
   Apple Watch Ultra 3 — 2026 Landing Page
   Interactive JavaScript
   ============================================ */

(function () {
  'use strict';

  // --- Cursor Glow ---
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // --- Navigation Scroll ---
  const nav = document.getElementById('nav');
  let lastScrollY = 0;

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;

    if (scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  }, { passive: true });

  // --- Mobile Menu ---
  var menuBtn = document.getElementById('navMenuBtn');
  var mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      menuBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });

    // Close menu on link click
    var mobileLinks = mobileMenu.querySelectorAll('.mobile-menu-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });
  }

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Scroll Reveal (IntersectionObserver) ---
  var revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // --- Health Section Animation Trigger ---
  var healthCards = document.querySelectorAll('.health-card');

  if ('IntersectionObserver' in window) {
    var healthObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          healthObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    healthCards.forEach(function (card) {
      healthObserver.observe(card);
    });
  }

  // --- Hero Particles ---
  var particlesContainer = document.getElementById('heroParticles');

  if (particlesContainer) {
    for (var i = 0; i < 30; i++) {
      var particle = document.createElement('div');
      particle.className = 'hero-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (6 + Math.random() * 6) + 's';
      particle.style.width = (1 + Math.random() * 2) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }

  // --- Design Watch Time ---
  var designWatchTime = document.getElementById('designWatchTime');

  function updateDesignTime() {
    if (designWatchTime) {
      var now = new Date();
      var hours = now.getHours();
      var minutes = now.getMinutes();
      designWatchTime.textContent =
        (hours < 10 ? '0' : '') + hours + ':' +
        (minutes < 10 ? '0' : '') + minutes;
    }
  }

  updateDesignTime();
  setInterval(updateDesignTime, 10000);

  // --- Color Picker ---
  var colorOptions = document.querySelectorAll('.color-option');
  var designWatchFace = document.querySelector('.design-watch-face');

  var colorMap = {
    natural: { bg: 'linear-gradient(145deg, #6a6a6a 0%, #3a3a3a 50%, #4a4a4a 100%)', border: 'rgba(180, 180, 180, 0.2)' },
    black: { bg: 'linear-gradient(145deg, #2a2a2a 0%, #0a0a0a 50%, #1a1a1a 100%)', border: 'rgba(80, 80, 80, 0.2)' },
    blue: { bg: 'linear-gradient(145deg, #3a4a6a 0%, #1a2a4a 50%, #2a3a5a 100%)', border: 'rgba(100, 130, 180, 0.2)' },
    orange: { bg: 'linear-gradient(145deg, #6a4a3a 0%, #4a2a1a 50%, #5a3a2a 100%)', border: 'rgba(210, 105, 30, 0.2)' }
  };

  colorOptions.forEach(function (option) {
    option.addEventListener('click', function () {
      colorOptions.forEach(function (o) { o.classList.remove('color-option--active'); });
      option.classList.add('color-option--active');

      var color = option.getAttribute('data-color');
      if (designWatchFace && colorMap[color]) {
        designWatchFace.style.background = colorMap[color].bg;
        designWatchFace.style.borderColor = colorMap[color].border;
      }
    });
  });

  // --- Parallax on design watch (subtle tilt on mouse move) ---
  var designWatch = document.getElementById('designWatch');

  if (designWatch) {
    designWatch.addEventListener('mousemove', function (e) {
      var rect = designWatch.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;

      var face = designWatch.querySelector('.design-watch-face');
      if (face) {
        face.style.transform =
          'rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) scale(1.02)';
      }
    });

    designWatch.addEventListener('mouseleave', function () {
      var face = designWatch.querySelector('.design-watch-face');
      if (face) {
        face.style.transform = 'rotateY(0) rotateX(0) scale(1)';
      }
    });
  }

  // --- Counter Animation for Spec Numbers ---
  var statNumbers = document.querySelectorAll('.feature-stat-number');

  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.textContent, 10);
    if (isNaN(target)) return;

    var start = 0;
    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      var current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  // --- Detail Numbers Counter ---
  var detailNumbers = document.querySelectorAll('.detail-number');

  if ('IntersectionObserver' in window) {
    var detailObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var text = el.textContent.trim();
          var numericPart = parseInt(text, 10);

          if (!isNaN(numericPart) && text === String(numericPart)) {
            animateDetailCounter(el, numericPart);
          }
          detailObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    detailNumbers.forEach(function (el) {
      detailObserver.observe(el);
    });
  }

  function animateDetailCounter(el, target) {
    var duration = 1200;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

})();
