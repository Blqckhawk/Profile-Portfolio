const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const revealItems = document.querySelectorAll('.reveal');

const setTheme = (theme) => {
  document.body.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.innerHTML = theme === 'light' ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
  }
  localStorage.setItem('portfolio-theme', theme);
};

const getStoredTheme = () => {
  const savedTheme = localStorage.getItem('portfolio-theme');
  return savedTheme === 'light' ? 'light' : 'dark';
};

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (themeToggle) {
  const initialTheme = getStoredTheme();
  setTheme(initialTheme);
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

const validateField = (field) => {
  const value = field.value.trim();
  const errorElement = document.querySelector(`[data-error-for="${field.name}"]`);

  if (field.name === 'name' && value.length < 2) {
    errorElement.textContent = 'Please enter your name.';
    return false;
  }

  if (field.name === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      errorElement.textContent = 'Please enter a valid email address.';
      return false;
    }
  }

  if (field.name === 'message' && value.length < 10) {
    errorElement.textContent = 'Please share a little more detail.';
    return false;
  }

  errorElement.textContent = '';
  return true;
};

if (contactForm) {
  ['name', 'email', 'message'].forEach((fieldName) => {
    const field = contactForm.querySelector(`[name="${fieldName}"]`);
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.value.trim()) {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = ['name', 'email', 'message'].map((fieldName) => contactForm.querySelector(`[name="${fieldName}"]`));
    const isValid = fields.every(validateField);

    if (!isValid) {
      if (formStatus) {
        formStatus.textContent = 'Please fix the highlighted fields before sending.';
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = 'Thanks! Your message is ready to send.';
    }
    contactForm.reset();
  });
}
