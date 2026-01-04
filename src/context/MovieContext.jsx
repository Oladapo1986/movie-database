import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const MovieContext = createContext();

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) throw new Error('useMovies must be used within MovieProvider');
  return context;
};

export const MovieProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ genre: '', minRating: 0 });

  // Load watchlist from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('movieWatchlist');
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load watchlist:', e);
      }
    }
  }, []);

  // Save watchlist whenever it changes
  useEffect(() => {
    localStorage.setItem('movieWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = useCallback((movie) => {
    setWatchlist(prev => {
      if (prev.find(m => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId) => {
    setWatchlist(prev => prev.filter(m => m.id !== movieId));
  }, []);

  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some(m => m.id === movieId);
  }, [watchlist]);

  const value = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};