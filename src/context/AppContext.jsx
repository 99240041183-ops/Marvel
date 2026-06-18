import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('mcu_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('mcu_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [watchProgress, setWatchProgress] = useState(() => {
    const saved = localStorage.getItem('mcu_progress');
    return saved ? JSON.parse(saved) : {};
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    const saved = localStorage.getItem('mcu_isAdmin');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('mcu_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('mcu_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('mcu_progress', JSON.stringify(watchProgress));
  }, [watchProgress]);

  useEffect(() => {
    localStorage.setItem('mcu_isAdmin', JSON.stringify(isAdmin));
  }, [isAdmin]);

  const toggleWatchlist = (movie) => {
    setWatchlist(prev => 
      prev.some(m => m.id === movie.id) 
        ? prev.filter(m => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some(m => m.id === movieId);
  };

  const toggleFavorites = (movie) => {
    setFavorites(prev =>
      prev.some(m => m.id === movie.id)
        ? prev.filter(m => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const isInFavorites = (movieId) => {
    return favorites.some(m => m.id === movieId);
  };

  const updateProgress = (movieId, progress) => {
    setWatchProgress(prev => ({
      ...prev,
      [movieId]: progress
    }));
  };

  const getProgress = (movieId) => {
    return watchProgress[movieId] || 0;
  };

  const loginAsAdmin = (password) => {
    if (password === 'admin@mcu2024') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
  };

  return (
    <AppContext.Provider value={{
      watchlist,
      favorites,
      watchProgress,
      isAdmin,
      toggleWatchlist,
      isInWatchlist,
      toggleFavorites,
      isInFavorites,
      updateProgress,
      getProgress,
      loginAsAdmin,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};
