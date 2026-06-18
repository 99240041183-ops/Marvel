import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Clock, Star, Heart, HeartOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { isInWatchlist, toggleWatchlist, isInFavorites, toggleFavorites, getProgress } = useAppContext();
  const inWatchlist = isInWatchlist(movie.id);
  const inFavorites = isInFavorites(movie.id);
  const progress = getProgress(movie.id);

  return (
    <div className="movie-card">
      <div className="card-poster-wrapper">
        <img src={movie.poster} alt={movie.title} className="card-poster" loading="lazy" />
        <div className="card-overlay">
          <Link to={`/movie/${movie.id}`} className="play-button" aria-label={`Watch ${movie.title}`}>
            ▶
          </Link>
        </div>

        <div className="card-phase-badge">Phase {movie.phase}</div>

        <div className="card-actions">
          <button
            className={`action-btn watchlist-btn ${inWatchlist ? 'active' : ''}`}
            onClick={(e) => { 
              e.preventDefault(); 
              toggleWatchlist(movie); 
            }}
            aria-label={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
          >
            {inWatchlist ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>
          <button
            className={`action-btn favorites-btn ${inFavorites ? 'active' : ''}`}
            onClick={(e) => { 
              e.preventDefault(); 
              toggleFavorites(movie); 
            }}
            aria-label={inFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
            title={inFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
          >
            {inFavorites ? <Heart size={18} fill="currentColor" /> : <HeartOff size={18} />}
          </button>
        </div>

        {progress > 0 && (
          <div className="card-progress-bar">
            <div className="card-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      <div className="card-info">
        <h3 className="card-title">
          <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
        </h3>
        <div className="card-meta">
          <span className="meta-year">
            <Star size={12} className="meta-icon text-red" /> {movie.releaseYear}
          </span>
          <span className="meta-duration">
            <Clock size={12} className="meta-icon" /> {movie.duration} min
          </span>
        </div>
        <p className="card-rating">{movie.rating.toFixed(1)} ⭐</p>
      </div>
    </div>
  );
};

export default MovieCard;
