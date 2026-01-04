import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Plus, Check } from 'lucide-react';
import { useMovies } from '../context/MovieContext';
import { movieAPI } from '../services/api';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovies();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await movieAPI.getMovieDetails(parseInt(id));
        setMovie(data);
      } catch (err) {
        setError('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!movie) return <div className="text-center py-12">Movie not found</div>;

  const inWatchlist = isInWatchlist(movie.id);

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-2/3 p-6">
            <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <div className="flex items-center bg-yellow-100 px-3 py-1 rounded">
                <Star size={20} className="text-yellow-600 mr-1" fill="currentColor" />
                <span className="font-bold">{movie.rating?.toFixed(1)}/10</span>
              </div>
              <span className="text-gray-600">{movie.releaseDate}</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">{movie.genre}</span>
            </div>

            <button
              onClick={handleWatchlistToggle}
              className={`mb-6 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition ${
                inWatchlist
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {inWatchlist ? (
                <>
                  <Check size={20} />
                  In Watchlist
                </>
              ) : (
                <>
                  <Plus size={20} />
                  Add to Watchlist
                </>
              )}
            </button>

            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Overview</h2>
              <p className="text-gray-700 leading-relaxed">{movie.overview}</p>
            </div>

            {movie.cast && movie.cast.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-2">Cast</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 px-3 py-1 rounded text-gray-700"
                    >
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;