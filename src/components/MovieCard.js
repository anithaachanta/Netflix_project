import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="movie">
      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
      />
    </div>
  );
}

export default MovieCard;