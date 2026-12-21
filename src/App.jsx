import { useEffect, useState } from 'react';
import { Routes, Route, useParams, Link, useNavigate } from 'react-router-dom';
import MovieCard from './MovieCard.jsx';

function Home({ query, setQuery }) {
  const [allMovies, setAllMovies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedGenre, setSelectedGenre] = useState('');

  useEffect(() => {
    fetch('/api/Movies')
      .then((res) => res.json())
      .then((data) => { setAllMovies(data); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);

  const filtered = allMovies.filter((m) => {
  const matchesTitle = m.Title.toLowerCase().includes(
    query.trim().toLowerCase()
  );

  const movieGenres = (m.Genres || '')
    .split(',')
    .map((genre) => genre.trim().toLowerCase());

  const matchesGenre = selectedGenre === '' ||
    movieGenres.includes(selectedGenre.toLowerCase());

  return matchesTitle && matchesGenre;
});

  const allGenres = [...new Set(
  allMovies.flatMap((movie) =>
    (movie.Genres || '').split(',').map((genre) => genre.trim())
  )
)].filter(Boolean).sort();

  return (
    
    <>
        <div className="genre-filter">
        <label htmlFor="genre-select">Filter by genre: </label>

        <select
          id="genre-select"
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}>
          <option value="">All Genres</option>

          {allGenres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <p id="results-count">
        {status === 'loading' ? 'Loading…' : `Showing ${filtered.length} movie(s)`}
      </p>
      <ul className="cards">
        {filtered.map((movie) => (
          <Link to={`/movies/${movie.id}`} key={movie.id} style={{ textDecoration: 'none' }}>
             <MovieCard movie={movie} />
          </Link>
        ))}
      </ul>
    </>
  );
}

function MovieDetails() {
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetch(`/api/Movies/${id}`) 
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((data) => { setMovie(data); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, [id]);

  if (status === 'loading') return <p style={{ padding: '20px' }}>Loading...</p>;
  if (status === 'error') return <p style={{ padding: '20px' }}>Movie not found!</p>;

  return (
  <div className="movie-details">
    <Link to="/" className="back-link">
      ← Back to all movies
    </Link>

    <div className="movie-details-content">
      <div className="movie-details-poster">
        <img src={movie.Pic} alt={movie.Title} />
      </div>

      <div className="movie-details-info">
        <h1>{movie.Title}</h1>

        <p className="movie-score">
          Rotten Tomatoes Score: {movie.Score}
        </p>

        <p className="movie-ranking">
          Ranking: {movie.Ranking}
        </p>

        <div className="movie-description">
          <h2>Synopsis</h2>
          <p>{movie.FullSyn}</p>
        </div>

        <div className="movie-metadata">
          <p>
            <strong>Director:</strong> {movie.Director || 'Unknown'}
          </p>

          <p>
            <strong>Distributor:</strong> {movie.Distributor || 'Unknown'}
          </p>

          <p>
            <strong>Genres:</strong> {movie.Genres || 'Unknown'}
          </p>
        </div>

        <a
          href={movie.URL}
          target="_blank"
          rel="noopener noreferrer"
          className="movie-link"
        >
          View on Rotten Tomatoes
        </a>
      </div>
    </div>
  </div>
);
}
function RandomMovie() {
  const navigate = useNavigate();

  const [status, setStatus] = useState('loading');

  useEffect(() => {
    fetch('/api/Movies')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load movies');
        return res.json();
      })
      .then((data) => {
        if (data.length === 0) throw new Error('No movies available');

        const randomIndex = Math.floor(Math.random() * data.length);
        const randomMovie = data[randomIndex];

        navigate(`/movies/${randomMovie.id}`, { replace: true });
      })
      .catch(() => setStatus('error'));
  }, [navigate]);

  if (status === 'error') {
    return <p>Could not find a random movie.</p>;
  }

  return <p>Finding a random movie...</p>;
}
export default function App() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();


  const handleSearch = (e) => {
    setQuery(e.target.value);
    if (window.location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">Moviepedia</Link>
        
         <nav className="nav">
           <Link to="/">Home</Link>
           <Link to="/">Movies</Link> 
           <Link to="/random">Random</Link>
        </nav>
        <div className="field">
          <input
            type="search"
            placeholder="Search movies..."
            value={query}
            onChange={handleSearch}
          />
        </div>
      </header>

      <section id="movies">
        <Routes>
          <Route path="/" element={<Home query={query} setQuery={setQuery} />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/random" element={<RandomMovie />} />
        </Routes>
      </section>
    </>
  );
}
