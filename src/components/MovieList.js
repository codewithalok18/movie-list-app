import React, { useEffect, useState } from 'react';
import { getCollectionDetails } from '../api';
import './MovieList.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getCollectionDetails(10); // Example collection ID
        setMovies(data.parts || []);
      } catch {
        setError('Failed to load movies.');
      }
    };
    fetchMovies();
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <div className="movie-container">
      {movies.map((movie) => (
        <div key={movie.id} className="movie-card">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster"
          />
          <h3>{movie.title}</h3>
          <p>{movie.overview || 'No description available.'}</p>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
