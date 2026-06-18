// js/watchlist.js - Display user's favorite movies (watchlist)

const API_URL = '../data/movies.json'; // same as app.js
let movies = [];
let favoriteMovies = [];

// DOM elements
const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const phaseFilter = document.getElementById('phaseFilter');

async function loadMovies() {
  try {
    const response = await fetch(API_URL);
    movies = await response.json();
    movies.sort((a, b) => a.id - b.id);
    renderFavorites();
  } catch (e) {
    console.error('Failed to load movies:', e);
  }
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
}

function renderFavorites() {
  const favIds = getFavorites();
  favoriteMovies = movies.filter(m => favIds.includes(m.id));
  applyFilters();
}

function renderMovies(list) {
  movieGrid.innerHTML = '';
  list.forEach(movie => {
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
    // Click to detail page
    card.addEventListener('click', e => {
      if (e.target.classList.contains('fav-btn')) return;
      window.location.href = `movie.html?id=${movie.id}`;
    });
    // Favorite toggle
    const favBtn = card.querySelector('.fav-btn');
    favBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleFavorite(movie.id, favBtn);
      // Re‑render after toggling
      renderFavorites();
    });
    updateFavButton(movie.id, favBtn);
    movieGrid.appendChild(card);
  });
}

function toggleFavorite(id, btn) {
  const fav = getFavorites();
  const idx = fav.indexOf(id);
  if (idx === -1) fav.push(id); else fav.splice(idx, 1);
  localStorage.setItem('favorites', JSON.stringify(fav));
  updateFavButton(id, btn);
}

function updateFavButton(id, btn) {
  const fav = getFavorites();
  btn.style.color = fav.includes(id) ? 'var(--marvel-red)' : 'var(--marvel-blue)';
}

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  const phase = phaseFilter.value;
  const filtered = favoriteMovies.filter(m => {
    const matchTitle = m.title.toLowerCase().includes(query);
    const matchPhase = phase === 'all' || String(m.phase) === phase;
    return matchTitle && matchPhase;
  });
  renderMovies(filtered);
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Event listeners
searchInput.addEventListener('input', debounce(applyFilters, 300));
phaseFilter.addEventListener('change', applyFilters);

// Initialize after DOM ready (auth already ensures header visibility)
document.addEventListener('DOMContentLoaded', () => {
  loadMovies();
});
