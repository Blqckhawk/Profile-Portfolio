const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const revealItems = document.querySelectorAll('.reveal');

// --- Helpers: safe storage (private mode can throw) ---
const safeGet = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const safeSet = (key, val) => {
  try { localStorage.setItem(key, val); } catch {}
};

const setTheme = (theme) => {
  document.body.setAttribute('data-theme', theme);
  if (themeToggle) {
    const icon = themeToggle.querySelector('.theme-toggle-icon');
    if (icon) icon.textContent = theme === 'light' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
  }
  safeSet('portfolio-theme', theme);
};

const getStoredTheme = () => {
  const saved = safeGet('portfolio-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  // Respect OS preference on first visit
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
};

const getPreferredTheme = () => getStoredTheme();

if (year) {
  year.textContent = new Date().getFullYear();
}

// --- Mobile nav: toggle, close on link/Escape/outside ---
if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };
  const openMenu = () => {
    navLinks.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('is-open')) return;
    if (navLinks.contains(e.target) || menuToggle.contains(e.target)) return;
    closeMenu();
  });
}

// --- Theme init ---
if (themeToggle) {
  const initialTheme = getPreferredTheme();
  setTheme(initialTheme);
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  });
}

// --- Reveal: IntersectionObserver with fallback ---
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// --- Form validation (a11y: aria-invalid + aria-describedby) ---
const validateField = (field) => {
  const value = field.value.trim();
  const errorElement = document.querySelector(`[data-error-for="${field.name}"]`);
  let message = '';

  if (field.name === 'name') {
    if (value.length === 0) message = 'Please enter your name.';
    else if (value.length < 2) message = 'Name must be at least 2 characters.';
    else if (value.length > 80) message = 'Name must be 80 characters or fewer.';
  }

  if (field.name === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) message = 'Please enter your email address.';
    else if (!emailPattern.test(value)) message = 'Please enter a valid email address.';
    else if (value.length > 254) message = 'Email is too long.';
  }

  if (field.name === 'message') {
    if (value.length === 0) message = 'Please enter a message.';
    else if (value.length < 10) message = 'Please share a little more detail (at least 10 characters).';
    else if (value.length > 2000) message = 'Message must be 2000 characters or fewer.';
  }

  if (message) {
    if (errorElement) errorElement.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    return false;
  }
  if (errorElement) errorElement.textContent = '';
  field.setAttribute('aria-invalid', 'false');
  return true;
};

if (contactForm) {
  const fieldNames = ['name', 'email', 'message'];
  const fields = fieldNames.map((n) => contactForm.querySelector(`[name="${n}"]`)).filter(Boolean);

  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    // Live-clear errors as user types; validate on each input for immediate feedback
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true' || field.value.trim().length > 0) {
        validateField(field);
      }
      if (formStatus) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = fields.every(validateField);

    if (!isValid) {
      if (formStatus) {
        formStatus.textContent = 'Please fix the highlighted fields before sending.';
        formStatus.className = 'form-status is-error';
      }
      const firstInvalid = fields.find((f) => f.getAttribute('aria-invalid') === 'true');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (formStatus) {
      formStatus.textContent = 'Thanks! Your message is ready to send. (Demo — connect to Formspree/Netlify to actually send.)';
      formStatus.className = 'form-status is-success';
    }
    contactForm.reset();
    fields.forEach((f) => f.setAttribute('aria-invalid', 'false'));
    // Auto-clear success after 6s
    setTimeout(() => {
      if (formStatus && formStatus.classList.contains('is-success')) {
        formStatus.textContent = '';
        formStatus.className = 'form-status';
      }
    }, 6000);
  });
}

// Respect reduced motion for floating card
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.hero-card').forEach((el) => {
    el.style.animation = 'none';
  });
}
