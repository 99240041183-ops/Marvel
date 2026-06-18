// js/movie.js - Script for movie detail page

const MOVIES_URL = '../data/movies.json'; // relative to movie.html
const urlParams = new URLSearchParams(window.location.search);
const movieId = parseInt(urlParams.get('id'));
const movieDetailEl = document.getElementById('movieDetail');

async function loadMovie() {
  try {
    const response = await fetch(MOVIES_URL);
    const movies = await response.json();
    const movie = movies.find(m => m.id === movieId);
    if (!movie) {
      movieDetailEl.innerHTML = '<p>Movie not found.</p>';
      return;
    }
    renderMovie(movie, movies);
  } catch (e) {
    console.error('Failed to load movies:', e);
    movieDetailEl.innerHTML = '<p>Error loading movie data.</p>';
  }
}

function renderMovie(movie, allMovies) {
  const isFav = JSON.parse(localStorage.getItem('favorites') || '[]').includes(movie.id);
  movieDetailEl.innerHTML = `
    <div class="movie-detail">
      <img class="banner" src="${movie.banner}" alt="${movie.title} banner" />
      <h2>${movie.title} <button class="fav-btn" aria-label="Toggle favorite">${isFav ? '★' : '☆'}</button></h2>
      <div class="meta">
        <div><strong>Year:</strong> ${movie.year}</div>
        <div><strong>Phase:</strong> ${movie.phase}</div>
        <div><strong>Duration:</strong> ${movie.duration}</div>
      </div>
      <p class="description">${movie.description}</p>
      <h3>Cast</h3>
      <ul class="cast-list">
        ${movie.cast.map(actor => `<li>${actor}</li>`).join('')}
      </ul>
      <h3>Trailer</h3>
      <iframe width="100%" height="400" src="${movie.trailerUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      <h3>Watch Movie</h3>
      <video id="moviePlayer" controls>
        <source src="${movie.video}" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <button class="next-btn" id="nextBtn">Next Movie</button>
    </div>
  `;

  // Favorite toggle
  const favBtn = movieDetailEl.querySelector('.fav-btn');
  favBtn.addEventListener('click', () => {
    toggleFavorite(movie.id, favBtn);
  });

  // Video progress handling
  const videoEl = document.getElementById('moviePlayer');
  const progressKey = `progress_${movie.id}`;
  // Load saved progress
  const savedTime = parseFloat(localStorage.getItem(progressKey) || '0');
  if (savedTime) {
    videoEl.currentTime = savedTime;
  }
  videoEl.addEventListener('timeupdate', () => {
    localStorage.setItem(progressKey, videoEl.currentTime);
  });

  // Next movie button
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.addEventListener('click', () => {
    const currentIndex = allMovies.findIndex(m => m.id === movie.id);
    const nextMovie = allMovies[currentIndex + 1];
    if (nextMovie) {
      window.location.href = `movie.html?id=${nextMovie.id}`;
    } else {
      alert('You have reached the last movie in the collection.');
    }
  });
}

function toggleFavorite(id, btn) {
  const fav = JSON.parse(localStorage.getItem('favorites') || '[]');
  const index = fav.indexOf(id);
  if (index === -1) {
    fav.push(id);
    btn.textContent = '★';
  } else {
    fav.splice(index, 1);
    btn.textContent = '☆';
  }
  localStorage.setItem('favorites', JSON.stringify(fav));
}

loadMovie();
