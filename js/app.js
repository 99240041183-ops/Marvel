// js/app.js - Main script for home page

const API_URL = '../data/movies.json'; // relative path from index.html
let movies = [];
let filteredMovies = [];

// DOM elements
const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const phaseFilter = document.getElementById('phaseFilter');

// Load movies JSON
async function loadMovies() {
  try {
    const response = await fetch(API_URL);
    movies = await response.json();
    // Sort by release order (id assumes order)
    movies.sort((a, b) => a.id - b.id);
    filteredMovies = movies;
    renderMovies();
  } catch (e) {
    console.error('Failed to load movies:', e);
  }
}

function renderMovies() {
  movieGrid.innerHTML = '';
  filteredMovies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.id = movie.id;
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy" />
      <button class="fav-btn" aria-label="Toggle favorite">★</button>
      <div class="info">
        <h3>${movie.title}</h3>
        <p>${movie.year} • Phase ${movie.phase}</p>
        <p>${movie.duration}</p>
      </div>
    `;
    // Click to go to detail page
    card.addEventListener('click', e => {
      // Prevent click on fav button from navigating
      if (e.target.classList.contains('fav-btn')) return;
      window.location.href = `movie.html?id=${movie.id}`;
    });
    // Favorite toggle
    const favBtn = card.querySelector('.fav-btn');
    favBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleFavorite(movie.id, favBtn);
    });
    // Initialize favorite state
    updateFavButton(movie.id, favBtn);
    movieGrid.appendChild(card);
  });
}

function toggleFavorite(id, btn) {
  const fav = JSON.parse(localStorage.getItem('favorites') || '[]');
  const index = fav.indexOf(id);
  if (index === -1) {
    fav.push(id);
  } else {
    fav.splice(index, 1);
  }
  localStorage.setItem('favorites', JSON.stringify(fav));
  updateFavButton(id, btn);
}

function updateFavButton(id, btn) {
  const fav = JSON.parse(localStorage.getItem('favorites') || '[]');
  if (fav.includes(id)) {
    btn.style.color = 'var(--marvel-red)';
  } else {
    btn.style.color = 'var(--marvel-blue)';
  }
}

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  const phase = phaseFilter.value;
  filteredMovies = movies.filter(m => {
    const matchesTitle = m.title.toLowerCase().includes(query);
    const matchesPhase = phase === 'all' || String(m.phase) === phase;
    return matchesTitle && matchesPhase;
  });
  renderMovies();
}

// Debounce helper
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Theme handling
function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light-theme');
  }
}

function setupThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// Event listeners
searchInput.addEventListener('input', debounce(applyFilters, 300));
phaseFilter.addEventListener('change', applyFilters);

// Initialize after DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupThemeToggle();
  loadMovies();
});
