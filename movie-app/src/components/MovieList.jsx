import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';
import { MovieCard } from './MovieCard';

export const MovieList = () => {
  const { movies, loading } = useContext(MovieContext);

  if (loading) return <div className="loading">Loading TV Series...</div>;

  return (
    <div className="main-content">
      <div className="search-container">
        <span className="search-icon">🔍</span>
        <input type="text" placeholder="Search for TV series" className="search-input" disabled />
      </div>

      <h2 className="page-title">TV Series</h2>

      <div className="movies-grid">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
};