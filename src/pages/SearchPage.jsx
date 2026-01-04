import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Film } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { useMovies } from '../context/MovieContext';
import { movieAPI } from '../services/api';

const SearchPage = () => {
  const { searchQuery, filters, setFilters } = useMovies();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const genres = ['Action', 'Drama', 'Sci-Fi', 'Crime', 'Thriller', 'Comedy', 'Horror', 'Romance'];

  const loadResults = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      let results;
      if (searchQuery) {
        results = await movieAPI.searchMovies(searchQuery);
      } else {
        results = await movieAPI.getTrending();
      }
      
      // Apply filters
      results = results.filter(m => {
        const genreMatch = !filters.genre || m.genre?.includes(filters.genre);
        const ratingMatch = m.rating >= filters.minRating;
        return genreMatch && ratingMatch;
      });
      
      setMovies(results);
    } catch (err) {
      setError('Failed to load search results');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filters]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        {searchQuery ? `Search Results for "${searchQuery}"` : 'Browse Movies'}
      </h1>

      <SearchBar />

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow my-6">
        <h2 className="font-bold mb-3">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Genre</label>
            <select
              value={filters.genre}
              onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Minimum Rating: {filters.minRating.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={filters.minRating}
              onChange={(e) => setFilters(prev => ({ ...prev, minRating: parseFloat(e.target.value) }))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={loadResults} />}
      {!loading && !error && (
        <>
          <p className="text-gray-600 mb-4">{movies.length} movies found</p>
          {movies.length === 0 ? (
            <div className="text-center py-12">
              <Film size={64} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No movies found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchPage;