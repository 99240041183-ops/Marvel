/* js/auth.js - Simple client-side authentication */

// Hard‑coded credentials (demo only)
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

function showHeader() {
  const header = document.getElementById('siteHeader');
  if (header) header.style.display = 'flex';
}

function hideHeader() {
  const header = document.getElementById('siteHeader');
  if (header) header.style.display = 'none';
}

function logout() {
  localStorage.removeItem('loggedIn');
  // After logout, hide header and go to login page
  hideHeader();
  window.location.href = 'login.html';
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }

  if (isLoggedIn()) {
    // User is authenticated – show site header
    showHeader();
  } else {
    // Not logged in – if we are not on login page, redirect
    if (!window.location.pathname.endsWith('login.html')) {
      window.location.href = 'login.html';
    }
  }
});
 - Simple client-side auth handling */

// Hard‑coded credentials (for demo only)
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin123';

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

function showHeader() {
  const header = document.getElementById('siteHeader');
  if (header) header.style.display = 'flex';
}

function hideHeader() {
  const header = document.getElementById('siteHeader');
  if (header) header.style.display = 'none';
}

function logout() {
  localStorage.removeItem('loggedIn');
  window.location.href = 'login.html';
}

// Attach logout handler if element exists
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }

  if (isLoggedIn()) {
    showHeader();
  } else {
    // Not logged in, redirect to login page unless already there
    if (!window.location.pathname.endsWith('login.html')) {
      window.location.href = 'login.html';
    }
  }
});
