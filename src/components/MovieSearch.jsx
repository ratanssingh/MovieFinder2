import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

export default function MovieSearch() {
  const API_KEY = "a8192034"; 
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const hardcodedMovies = [
    "tt3896198", "tt0111161", "tt0068646", "tt0468569", "tt0109830",
    "tt1375666", "tt0137523", "tt0102926", "tt0133093", "tt0120737"
  ];

  
  async function fetchMovies(signal) {
    try {
      setLoading(true);
      setError("");
      let results = [];

      if (query.trim() === "") {
        
        const promises = hardcodedMovies.map(id =>
          fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`, { signal })
            .then(res => res.json())
        );
        results = await Promise.all(promises);
      } else {
        
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`,
          { signal }
        );
        if (!res.ok) throw Error("Failed to fetch movies");

        const data = await res.json();
        if (data.Response === "False") throw Error(data.Error);

        
        const promises = data.Search.map(movie =>
          fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`, { signal })
            .then(res => res.json())
        );
        results = await Promise.all(promises);
      }

      setMovies(results);
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetchMovies(controller.signal);
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Search for movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        {movies.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}
