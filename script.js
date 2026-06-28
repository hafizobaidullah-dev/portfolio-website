/* ============================================================
   HAFIZ OBAIDULLAH — PORTFOLIO JAVASCRIPT
   ============================================================ */

'use strict';

/* ===== LOADING SCREEN ===== */
(function initLoader() {
  const loader   = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        revealOnScroll(); // trigger initial reveals
      }, 300);
    }
    progress.style.width = Math.min(pct, 100) + '%';
  }, 80);
  document.body.style.overflow = 'hidden';
})();

/* ===== CUSTOM CURSOR ===== */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;
  let mx = -100, my = -100, fx = -100, fy = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animateCursor() {
    cursor.style.left   = mx + 'px';
    cursor.style.top    = my + 'px';
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a, button, .skill-card, .project-card, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(1.8)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
})();

/* ===== SCROLL PROGRESS ===== */
(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();

/* ===== NAVBAR ===== */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!navbar) return;

  // Sticky
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    // Back to top
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // Hamburger
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
})();

/* ===== THEME TOGGLE ===== */
(function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const body = document.body;
  let isDark = true;

  function applyTheme(dark) {
    body.classList.toggle('dark-mode',  dark);
    body.classList.toggle('light-mode', !dark);
    body.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (icon) {
      icon.className = dark ? 'fas fa-sun' : 'fas fa-moon';
    }
    isDark = dark;
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }

  // Load saved
  const saved = localStorage.getItem('theme');
  applyTheme(saved !== 'light');

  if (btn) btn.addEventListener('click', () => applyTheme(!isDark));
})();

/* ===== TYPING ANIMATION ===== */
(function initTyping() {
  const el    = document.getElementById('typedText');
  if (!el) return;
  const words = ['Full Stack Developer','WordPress Developer','Software Engineer','React Learner','Problem Solver'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word    = words[wi];
    const current = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    el.textContent = current;

    let delay = deleting ? 60 : 100;
    if (!deleting && ci > word.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && ci < 0) {
      deleting = false;
      ci = 0;
      wi = (wi + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
})();

/* ===== PARTICLE CANVAS ===== */
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const colors = ['rgba(37,99,235,', 'rgba(124,58,237,', 'rgba(6,182,212,'];
  const PARTICLE_COUNT = Math.min(70, Math.floor(window.innerWidth / 18));

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x  = Math.random() * canvas.width;
      this.y  = init ? Math.random() * canvas.height : canvas.height + 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.r  = Math.random() * 2 + 0.5;
      this.a  = Math.random() * 0.5 + 0.1;
      this.c  = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c + this.a + ')';
      ctx.fill();
    }
  }

  const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

  // Draw connections
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(37,99,235,${(1 - d / 120) * 0.08})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== SCROLL REVEAL ===== */
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, 80 * (entry.target.dataset.delay || 0));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Stagger siblings
  const groups = {};
  elements.forEach(el => {
    const parent = el.parentElement;
    if (!groups[parent]) groups[parent] = [];
    groups[parent].push(el);
  });
  Object.values(groups).forEach(group => {
    group.forEach((el, i) => { el.dataset.delay = i; });
  });

  elements.forEach(el => obs.observe(el));
}
document.addEventListener('DOMContentLoaded', revealOnScroll);

/* ===== ANIMATED COUNTERS ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.ach-counter');
  if (!counters.length) return;

  function animateCounter(el) {
    const target  = parseFloat(el.dataset.target);
    const decimal = parseInt(el.dataset.decimal || 0);
    const suffix  = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = target * ease;
      el.textContent = value.toFixed(decimal) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
})();

/* ===== SKILL BARS ===== */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector('.skill-bar-fill');
        if (fill) {
          setTimeout(() => {
            fill.style.width = e.target.dataset.width + '%';
          }, 200);
        }
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => obs.observe(b));
})();

/* ===== SKILLS FILTER ===== */
(function initSkillsFilter() {
  const btns  = document.querySelectorAll('.skills-filter .filter-btn');
  const cards = document.querySelectorAll('#skillsGrid .skill-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
        }
      });
    });
  });
})();

/* ===== PROJECTS FILTER ===== */
(function initProjectsFilter() {
  const btns  = document.querySelectorAll('.projects-filter .filter-btn');
  const cards = document.querySelectorAll('#projectsGrid .project-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });
})();

/* ===== CONTACT FORM ===== */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearErrors() {
    ['nameError','emailError','messageError'].forEach(id => setError(id, ''));
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearErrors();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    let valid = true;

    if (!name)               { setError('nameError',    'Please enter your name.');        valid = false; }
    if (!validateEmail(email)){ setError('emailError',   'Please enter a valid email.');    valid = false; }
    if (!message)            { setError('messageError', 'Please enter your message.');     valid = false; }
    if (!valid) return;

    submitBtn.disabled   = true;
    submitBtn.innerHTML  = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    // Simulate send (replace with real endpoint)
    await new Promise(r => setTimeout(r, 1600));

    submitBtn.disabled   = false;
    submitBtn.innerHTML  = '<i class="fas fa-paper-plane"></i> Send Message';
    form.reset();
    if (success) success.classList.add('visible');
    setTimeout(() => success && success.classList.remove('visible'), 5000);
  });
})();

/* ===== RIPPLE EFFECT ===== */
(function initRipple() {
  document.querySelectorAll('.ripple').forEach(el => {
    el.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.cssText = `width:${size}px;height:${size}px;left:${x - size/2}px;top:${y - size/2}px`;
      this.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove());
    });
  });
})();

/* ===== BACK TO TOP ===== */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (btn) btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ===== FAB ===== */
(function initFAB() {
  const fab  = document.getElementById('fab');
  const main = fab && fab.querySelector('.fab-main');
  if (!main) return;
  main.addEventListener('click', () => fab.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!fab.contains(e.target)) fab.classList.remove('open');
  });
})();

/* ===== CV DOWNLOAD (placeholder) ===== */
(function initCV() {
  ['downloadCV','downloadCV2'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', e => {
      e.preventDefault();
      const toast = document.createElement('div');
      toast.textContent = '📄 CV will be available soon!';
      toast.style.cssText = `
        position:fixed; bottom:2rem; left:50%; transform:translateX(-50%);
        background:rgba(37,99,235,0.9); color:#fff; padding:0.75rem 1.5rem;
        border-radius:50px; font-size:0.85rem; z-index:9999;
        font-family:var(--font-ui); backdrop-filter:blur(10px);
        animation:fadeInDown 0.3s ease;
        box-shadow:0 8px 32px rgba(37,99,235,0.3);
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    });
  });
})();

/* ===== MOUSE PARALLAX on HERO ===== */
(function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.addEventListener('mousemove', e => {
    const { clientX: x, clientY: y } = e;
    const { offsetWidth: w, offsetHeight: h } = hero;
    const mx = (x / w - 0.5) * 20;
    const my = (y / h - 0.5) * 20;
    const visual = hero.querySelector('.hero-visual');
    if (visual) visual.style.transform = `translate(${mx * 0.3}px, ${my * 0.3}px)`;
    const glow = hero.querySelector('.hero-glow');
    if (glow) glow.style.backgroundPosition = `${50 + mx * 0.5}% ${50 + my * 0.5}%`;
  });
  hero.addEventListener('mouseleave', () => {
    const visual = hero.querySelector('.hero-visual');
    if (visual) visual.style.transform = '';
  });
})();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== STAGGER CARD REVEAL DELAY ===== */
(function addStaggerDelay() {
  const grids = [
    '#skillsGrid .skill-card',
    '#projectsGrid .project-card',
    '.achievements-grid .achievement-card',
    '.strengths-grid .strength-card',
  ];
  grids.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.style.transitionDelay = (i * 60) + 'ms';
    });
  });
})();
