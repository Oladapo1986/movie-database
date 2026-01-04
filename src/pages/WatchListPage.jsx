import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Film } from 'lucide-react';
import { useMovies } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';

const WatchlistPage = () => {
  const { watchlist } = useMovies();
  const navigate = useNavigate();

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold flex items-center">
          <Clock className="mr-3" size={32} />
          My Watchlist
        </h1>
        <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
          {watchlist.length} movies
        </span>
      </div>

      {watchlist.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Film size={64} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">Your watchlist is empty</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Discover Movies
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;