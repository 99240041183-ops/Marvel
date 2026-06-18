import React, { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MCU_MOVIES, getMovieById, getNextMovie } from '../data/moviesData';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, Bookmark, BookmarkCheck, ChevronRight, ChevronLeft, Play, Users, Calendar, Clock, Heart, HeartOff } from 'lucide-react';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = getMovieById(id);
  const nextMovie = movie ? getNextMovie(movie.id) : null;
  const { isInWatchlist, toggleWatchlist, isInFavorites, toggleFavorites, updateProgress, getProgress } = useAppContext();
  const inWatchlist = movie ? isInWatchlist(movie.id) : false;
  const inFavorites = movie ? isInFavorites(movie.id) : false;
  const progress = movie ? getProgress(movie.id) : 0;

  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  if (!movie) {
    return (
      <div className="not-found">
        <h2>Movie not found.</h2>
        <Link to="/" className="back-home-btn">← Back to Home</Link>
      </div>
    );
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const pct = Math.round((videoRef.current.currentTime / videoRef.current.duration) * 100);
      if (!isNaN(pct)) updateProgress(movie.id, pct);
    }
  };

  const handlePreviousMovie = () => {
    const currentIndex = MCU_MOVIES.findIndex(m => m.id === movie.id);
    if (currentIndex > 0) {
      navigate(`/movie/${MCU_MOVIES[currentIndex - 1].id}`);
      window.scrollTo(0, 0);
    }
  };

  const handleNextMovie = () => {
    if (nextMovie) {
      navigate(`/movie/${nextMovie.id}`);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="detail-page">
      {/* Banner */}
      <div className="detail-banner">
        <img src={movie.banner} alt={movie.title} className="detail-banner-img" />
        <div className="detail-banner-overlay" />
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} /> Back
        </button>
        <div className="container detail-banner-content">
          <div className="detail-badge">Phase {movie.phase}</div>
          <h1 className="detail-title">{movie.title}</h1>
          <div className="detail-meta-row">
            <span><Calendar size={14} /> {movie.releaseYear}</span>
            <span><Clock size={14} /> {movie.duration} min</span>
            <span className="rating">⭐ {movie.rating.toFixed(1)}</span>
          </div>
          <div className="detail-actions">
            <button className="btn-primary" onClick={() => setIsPlaying(true)}>
              <Play size={18} fill="white" /> Watch Now
            </button>
            <button
              className={`btn-secondary ${inWatchlist ? 'active' : ''}`}
              onClick={() => toggleWatchlist(movie)}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
            <button
              className={`btn-icon-large ${inFavorites ? 'active' : ''}`}
              onClick={() => toggleFavorites(movie)}
              title={inFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
            >
              {inFavorites ? <Heart size={18} fill="currentColor" /> : <HeartOff size={18} />}
            </button>
          </div>
        </div>
      </div>

      <div className="container detail-body">
        <div className="detail-layout">
          {/* Left: Info */}
          <div className="detail-left">
            {/* Video Player */}
            <section className="video-section">
              <h2 className="section-title">🎬 Video Player</h2>
              {isPlaying ? (
                <div className="video-player-wrap">
                  <video
                    ref={videoRef}
                    controls
                    autoPlay
                    onTimeUpdate={handleTimeUpdate}
                    className="video-player"
                    poster={movie.banner}
                  >
                    <source src="" type="video/mp4" />
                    <p className="video-placeholder-msg">
                      Video stream would load here in a real streaming service. Upload videos in the admin panel.
                    </p>
                  </video>
                  {progress > 0 && (
                    <div className="progress-info">
                      <span>Watch Progress: {progress}%</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="video-thumbnail" onClick={() => setIsPlaying(true)}>
                  <img src={movie.banner} alt="thumbnail" />
                  <div className="video-play-icon">▶</div>
                </div>
              )}
            </section>

            {/* Trailer */}
            <section className="trailer-section">
              <h2 className="section-title">📺 Official Trailer</h2>
              <div className="trailer-embed">
                <iframe
                  src={movie.trailer}
                  title={`${movie.title} Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>

            {/* Description */}
            <section className="description-section">
              <h2 className="section-title">📋 Synopsis</h2>
              <p className="description-text">{movie.description}</p>
              <div className="movie-details">
                <div className="detail-item">
                  <span className="label">Director:</span>
                  <span className="value">{movie.director}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Genres:</span>
                  <span className="value">{movie.genre.join(', ')}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Release Date:</span>
                  <span className="value">{new Date(movie.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Sidebar */}
          <div className="detail-right">
            {/* Poster */}
            <div className="detail-poster-wrap">
              <img src={movie.poster} alt={movie.title} className="detail-poster" />
            </div>

            {/* Cast */}
            <div className="cast-card">
              <h2 className="section-title">
                <Users size={18} className="text-red" /> Cast
              </h2>
              <ul className="cast-list">
                {movie.cast.map((actor, i) => (
                  <li key={i} className="cast-item">
                    <div className="cast-avatar" style={{ backgroundColor: `hsl(${i * 60}, 70%, 50%)` }}>
                      {actor.split(' ').map(n => n.charAt(0)).join('')}
                    </div>
                    <span>{actor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="navigation-card">
              <p className="nav-label">MCU Timeline Navigation</p>
              <div className="nav-buttons">
                <button 
                  className="nav-btn prev-btn"
                  onClick={handlePreviousMovie}
                  disabled={MCU_MOVIES[0].id === movie.id}
                  title="Previous movie in MCU"
                >
                  <ChevronLeft size={18} /> Previous
                </button>
                <button 
                  className="nav-btn next-btn"
                  onClick={handleNextMovie}
                  disabled={!nextMovie}
                  title="Next movie in MCU"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Next Movie Card */}
            {nextMovie && (
              <div className="next-movie-card">
                <p className="next-label">⏭️ Up Next in MCU</p>
                <img src={nextMovie.poster} alt={nextMovie.title} className="next-poster" />
                <div className="next-info">
                  <h3 className="next-title">{nextMovie.title}</h3>
                  <p className="next-meta">{nextMovie.releaseYear} • Phase {nextMovie.phase}</p>
                </div>
                <Link to={`/movie/${nextMovie.id}`} className="next-btn">
                  Watch Next <ChevronRight size={18} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
