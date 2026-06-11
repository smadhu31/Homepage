// script.js – Handles login page interactions and home page behavior

document.addEventListener('DOMContentLoaded', () => {
  // Password show/hide toggle
  const toggleBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;
      toggleBtn.setAttribute('aria-label', type === 'password' ? 'Show password' : 'Hide password');
      toggleBtn.textContent = type === 'password' ? '👁️' : '🙈';
    });
  }

  // Login form handling (only on index.html)
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Clear previous messages
      clearErrors();
      const email = document.getElementById('email').value.trim();
      const password = passwordInput.value.trim();
      let valid = true;

      if (!email) {
        showError('emailError', 'Email is required');
        valid = false;
      }
      if (!password) {
        showError('passwordError', 'Password is required');
        valid = false;
      }

      if (!valid) return;

      // Simple credential check (hard‑coded as per requirement)
      const VALID_EMAIL = 'admin@gmail.com';
      const VALID_PASS = '123456';

      const errorEl = document.getElementById('loginError');
      if (email === VALID_EMAIL && password === VALID_PASS) {
        sessionStorage.setItem('email', email);
        window.location.href = 'home.html';
      } else {
        errorEl.textContent = 'Invalid Email or Password';
      }
    });
  }

  // Home page logic (only on home.html) – no additional UI elements required per specification.
  if (window.location.pathname.endsWith('home.html')) {
    // No extra script needed; the page displays a static welcome message.
  }
});

function showError(elementId, message) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = message;
    el.style.color = '#e74c3c';
  }
}

function clearErrors() {
  ['emailError', 'passwordError', 'loginFeedback'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}
