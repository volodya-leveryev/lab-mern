import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="cursor-pointer bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform"
    >
      <img
        src={posterUrl}
        alt={movie.title}
        className="w-full h-96 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold">{movie.title}</h2>
        <p className="text-gray-600 text-sm">{year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
