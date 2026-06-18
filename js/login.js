// js/login.js - Handles login form submission

// Simple validation against hard‑coded credentials (same as in auth.js)
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      // Store login flag
      localStorage.setItem('loggedIn', 'true');
      // Redirect to home page
      window.location.href = 'index.html';
    } else {
      // Show error
      errorMsg.style.display = 'block';
    }
  });
}
