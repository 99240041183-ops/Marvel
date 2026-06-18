import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import MovieCard from '../components/MovieCard';
import { BookmarkX, Heart } from 'lucide-react';
import './Watchlist.css';

const Watchlist = () => {
  const { watchlist, favorites } = useAppContext();
  const [activeTab, setActiveTab] = useState('watchlist');

  const displayList = activeTab === 'watchlist' ? watchlist : favorites;
  const tabLabel = activeTab === 'watchlist' ? 'Watchlist' : 'Favorites';

  return (
    <main className="watchlist-page">
      <div className="container">
        <div className="watchlist-header">
          <h1>My <span className="text-red">{tabLabel}</span></h1>
          <p className="text-muted">{displayList.length} movie{displayList.length !== 1 ? 's' : ''} saved</p>
        </div>

        {/* Tabs */}
        <div className="watchlist-tabs">
          <button
            className={`tab-btn ${activeTab === 'watchlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('watchlist')}
          >
            📋 Watchlist ({watchlist.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ Favorites ({favorites.length})
          </button>
        </div>

        {displayList.length === 0 ? (
          <div className="watchlist-empty">
            {activeTab === 'watchlist' ? (
              <>
                <BookmarkX size={64} className="empty-icon" />
                <h2>Your watchlist is empty</h2>
                <p>Start adding movies you want to watch later.</p>
              </>
            ) : (
              <>
                <Heart size={64} className="empty-icon" />
                <h2>No favorites yet</h2>
                <p>Mark your favorite MCU movies to see them here.</p>
              </>
            )}
            <Link to="/" className="browse-btn">Browse MCU Movies</Link>
          </div>
        ) : (
          <div className="movies-grid">
            {displayList.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Watchlist;
