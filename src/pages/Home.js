import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import MovieCard from "../components/MovieCard";
import { API_URL, SEARCH_URL } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");

  const fetchMovies = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results || []);
  };

  useEffect(() => {
    fetchMovies(API_URL);
  }, []);

  useEffect(() => {
    if (query.trim()) {
      fetchMovies(SEARCH_URL + query);
    } else {
      fetchMovies(API_URL);
    }
  }, [query]);

  return (
    <>
      <Navbar query={query} setQuery={setQuery} />
      <Banner />

      <section className="movies-section">
        <h2>Popular Movies</h2>
        <div className="movies">
          {movies.map(
            (movie) =>
              movie.poster_path && <MovieCard key={movie.id} movie={movie} />
          )}
        </div>
      </section>
    </>
  );
}

export default Home;