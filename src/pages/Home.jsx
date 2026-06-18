import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MCU_MOVIES, searchMovies } from '../data/moviesData';
import MovieCard from '../components/MovieCard';
import PhaseFilter from '../components/PhaseFilter';
import { TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [selectedPhase, setSelectedPhase] = useState(0);

  let filtered = MCU_MOVIES;

  // Apply search filter
  if (searchQuery) {
    filtered = searchMovies(searchQuery);
  }

  // Apply phase filter
  if (selectedPhase !== 0) {
    filtered = filtered.filter(movie => movie.phase === selectedPhase);
  }

  const phases = selectedPhase === 0 ? [1, 2, 3, 4, 5] : [selectedPhase];

  return (
    <main className="home-page">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-gradient"></div>
        <div className="hero-content-wrapper">
          <div className="container hero-content">
            <div className="hero-badge">
              <TrendingUp size={16} />
              <span>Marvel Cinematic Universe</span>
            </div>
            <h1 className="hero-title">The <span className="text-red">MCU</span> Collection</h1>
            <p className="hero-sub">All {MCU_MOVIES.length} films in chronological order. Your universe, your marathon.</p>
          </div>
        </div>
      </section>

      <div className="container home-content">
        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">{MCU_MOVIES.length}</span>
            <span className="stat-label">Movies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">5</span>
            <span className="stat-label">Phases</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">2008–2024</span>
            <span className="stat-label">Timeline</span>
          </div>
        </div>

        {/* Filter */}
        <PhaseFilter selectedPhase={selectedPhase} onPhaseChange={setSelectedPhase} />

        {/* Search Result Label */}
        {searchQuery && (
          <p className="search-result-label">
            Showing results for: <strong className="text-red">"{searchQuery}"</strong>
            {filtered.length === 0 && ' — No movies found.'}
          </p>
        )}

        {/* Movies Grid By Phase */}
        {filtered.length > 0 ? (
          phases.map(phase => {
            const phaseMovies = filtered.filter(m => m.phase === phase);
            if (phaseMovies.length === 0) return null;
            return (
              <section key={phase} className="phase-section">
                <div className="phase-header">
                  <div className="phase-line" />
                  <h2 className="phase-title">Phase <span className="text-red">{phase}</span></h2>
                  <div className="phase-line" />
                </div>
                <div className="movies-grid">
                  {phaseMovies.map((movie, index) => (
                    <div key={movie.id} style={{ animationDelay: `${index * 0.06}s` }}>
                      <MovieCard movie={movie} />
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="empty-state">
            <p>No movies found. Try a different search or phase filter.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
