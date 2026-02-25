import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`/api/overview?limit=1&id=${id}`)
      .then((res) => {
        const found = res.data.find((m) => String(m.id) === id);
        setMovie(found);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) return <div className="p-8">Loading...</div>;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row gap-8">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-80 object-cover rounded-lg"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>

          <p className="text-gray-700 mb-4">{movie.overview}</p>

          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Release date:</strong> {movie.release_date}</p>
            <p><strong>Runtime:</strong> {movie.runtime} min</p>
            <p><strong>Rating:</strong> {movie.vote_average}</p>
            <p><strong>Budget:</strong> ${movie.budget}</p>
            <p><strong>Revenue:</strong> ${movie.revenue}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
