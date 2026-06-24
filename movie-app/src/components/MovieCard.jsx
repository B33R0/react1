import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

export const MovieCard = ({ movie }) => {
  const { savedTitles, toggleSaveMovie } = useContext(MovieContext);
  const isSaved = savedTitles.includes(movie.title);

  const imageUrl = movie.thumbnail?.regular?.large || "https://via.placeholder.com/400x250";

  return (
    <div className="movie-card">
      <div className="thumbnail-container">
        <img src={imageUrl} alt={movie.title} className="movie-thumbnail" />
        <button className="bookmark-btn" onClick={() => toggleSaveMovie(movie.title)}>
          <svg width="12" height="14" viewBox="0 0 12 14" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.61 0H1.386C.622 0 0 .623 0 1.387v11.23c0 .53.4.856.842.648l4.63-2.187a1.03 1.03 0 0 1 .894 0l4.631 2.187c.44.208.842-.119.842-.648V1.387C11.999.623 11.377 0 10.611 0Z" 
                  fill={isSaved ? "#FFF" : "none"} 
                  stroke="#FFF" 
                  strokeWidth="1.5"/>
          </svg>
        </button>
      </div>
      <div className="movie-details">
        <div className="movie-meta">
          <span>{movie.year}</span> • 
          <span> {movie.category === 'Movie' ? '🎬 Movie' : '📺 TV Series'}</span> • 
          <span>{movie.rating}</span>
        </div>
        <h3 className="movie-title">{movie.title}</h3>
      </div>
    </div>
  );
};