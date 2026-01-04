// API Configuration
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Mock data for development
const MOCK_MOVIES = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    poster_path: "/9O7gLzmreU0nGkIB6K3BsJbzvNv.jpg",
    overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    vote_average: 9.3,
    release_date: "1994-09-23",
    genre_ids: [18],
    genres: ['Drama']
  },
  {
    id: 2,
    title: "The Dark Knight",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    overview: "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests.",
    vote_average: 9.0,
    release_date: "2008-07-18",
    genre_ids: [28, 80, 18],
    genres: ['Action', 'Crime', 'Drama']
  },
  {
    id: 3,
    title: "Inception",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    vote_average: 8.8,
    release_date: "2010-07-16",
    genre_ids: [28, 878, 53],
    genres: ['Action', 'Sci-Fi', 'Thriller']
  }
];

// Helper function to format movie data
const formatMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  poster: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Image',
  overview: movie.overview,
  rating: movie.vote_average,
  releaseDate: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
  genre: movie.genres ? movie.genres.join(', ') : 'Unknown',
  cast: movie.cast || []
});

// API service object
export const movieAPI = {
  // Get trending movies
  getTrending: async () => {
    try {
      // If no API key, return mock data
      if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_MOVIES.map(formatMovie);
      }

      const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
      if (!response.ok) throw new Error('Failed to fetch trending movies');
      
      const data = await response.json();
      return data.results.slice(0, 6).map(formatMovie);
    } catch (error) {
      console.error('Error fetching trending movies:', error);
      return MOCK_MOVIES.map(formatMovie);
    }
  },

  // Search movies by title
  searchMovies: async (query) => {
    try {
      if (!query) return movieAPI.getTrending();
      
      if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
        await new Promise(resolve => setTimeout(resolve, 600));
        return MOCK_MOVIES
          .filter(m => m.title.toLowerCase().includes(query.toLowerCase()))
          .map(formatMovie);
      }

      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error('Failed to search movies');
      
      const data = await response.json();
      return data.results.map(formatMovie);
    } catch (error) {
      console.error('Error searching movies:', error);
      return MOCK_MOVIES
        .filter(m => m.title.toLowerCase().includes(query.toLowerCase()))
        .map(formatMovie);
    }
  },

  // Get movie details by ID
  getMovieDetails: async (id) => {
    try {
      if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
        await new Promise(resolve => setTimeout(resolve, 500));
        const movie = MOCK_MOVIES.find(m => m.id === id);
        return movie ? formatMovie(movie) : null;
      }

      const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits`);
      if (!response.ok) throw new Error('Failed to fetch movie details');
      
      const data = await response.json();
      const movie = {
        ...data,
        genres: data.genres.map(g => g.name),
        cast: data.credits?.cast?.slice(0, 5).map(c => c.name) || []
      };
      return formatMovie(movie);
    } catch (error) {
      console.error('Error fetching movie details:', error);
      const movie = MOCK_MOVIES.find(m => m.id === id);
      return movie ? formatMovie(movie) : null;
    }
  }
};