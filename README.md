# Interactive Movie Database

A modern, production-quality React application for browsing and managing your movie watchlist.

## Features

- Browse trending movies
- Search movies by title
- Filter by genre and rating
- Add/remove movies to watchlist
- Persistent watchlist (localStorage)
- Fully responsive design
- Fast and optimized

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Lucide Icons
- Vite
- TMDb API (optional)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/movie-database.git
cd movie-database
```

2. Install dependencies:

```bash
npm install
```

3. (Optional) Add TMDb API key:

   - Create a `.env` file in the root directory
   - Add your API key: `VITE_TMDB_API_KEY=your_api_key_here`
   - Get a free API key at https://www.themoviedb.org/settings/api

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:5173 in your browser

## Project Structure

```
movie-database/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── MovieCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Loader.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── SearchPage.jsx
│   │   ├── MovieDetailsPage.jsx
│   │   └── WatchlistPage.jsx
│   ├── context/         # React Context for state management
│   │   └── MovieContext.jsx
│   ├── services/        # API abstraction layer
│   │   └── api.js
│   ├── App.jsx          # Main app component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── .env.example         # Environment variables template
├── package.json
└── README.md
```

## Building for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## Deployment

You can deploy this app to:

- Vercel: `npm i -g vercel && vercel`
- Netlify: Drag and drop the `dist` folder
- GitHub Pages: See deployment guide

## Architecture Decisions

### State Management

- **Context API** chosen for global state (watchlist, filters)
- Lightweight and sufficient for this app's complexity
- No need for Redux overhead

### API Abstraction

- All API calls centralized in `services/api.js`
- Easy to switch between mock data and real API
- Graceful fallback to mock data if API key missing

### Component Structure

- **Presentational components** (MovieCard, Loader) are reusable
- **Page components** handle data fetching and business logic
- Clear separation of concerns

### Routing

- React Router v6 for navigation
- Clean URL structure (`/movie/:id`)
- Programmatic navigation where needed

### Styling

- Tailwind CSS for rapid development
- Mobile-first responsive design
- Custom utilities for special cases

## Future Enhancements

- [ ] User authentication
- [ ] Movie reviews and ratings
- [ ] Advanced filtering (year, language)
- [ ] Infinite scroll pagination
- [ ] Dark mode
- [ ] Share watchlist feature

## License

MIT License - feel free to use for your projects!
