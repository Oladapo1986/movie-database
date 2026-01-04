import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { movieAPI } from '../services/api';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadTrending = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieAPI.getTrending();
      setMovies(data);
    } catch (err) {
      setError('Failed to load trending movies');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrending();
  }, [loadTrending]);

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center">
          <TrendingUp className="mr-3" size={36} />
          Trending Now
        </h1>
        <p className="text-blue-100">Discover the most popular movies of the moment</p>
      </div>

      <SearchBar />

      <div className="mt-8">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={loadTrending} />}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;