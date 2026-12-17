export default function MovieCard({ movie }) {
  return (
    <li className="movie-card">
      <img
        className="movie-poster"
        src={movie.Pic}
        alt={`${movie.Title} Poster`}
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{`Rank ${movie.Ranking} · ⭐ ${movie.Score}`}</p>
        <p>{`${movie.Genres}`}</p>
        <p>{`${movie.Syn}...`}</p>
      </div>
    </li>
  );
}