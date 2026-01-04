import React from 'react';
import { Star, Plus, Check } from 'lucide-react';
import { useMovies } from '../context/MovieContext';

const MovieCard = ({ movie, onClick }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovies();
  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistToggle = (e) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div
      onClick={() => onClick(movie)}
      className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-xl"
    >
      <div className="relative">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-64 object-cover"
        />
        <button
          onClick={handleWatchlistToggle}
          className={`absolute top-2 right-2 p-2 rounded-full ${
            inWatchlist ? 'bg-green-600' : 'bg-gray-800 bg-opacity-70'
          } text-white hover:scale-110 transition`}
        >
          {inWatchlist ? <Check size={20} /> : <Plus size={20} />}
        </button>
        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 px-2 py-1 rounded flex items-center">
          <Star size={16} className="text-yellow-400 mr-1" fill="currentColor" />
          <span className="text-white font-bold">{movie.rating?.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate">{movie.title}</h3>
        <p className="text-gray-600 text-sm mb-2">{movie.releaseDate} • {movie.genre}</p>
        <p className="text-gray-700 text-sm line-clamp-2">{movie.overview}</p>
      </div>
    </div>
  );
};

export default MovieCard;