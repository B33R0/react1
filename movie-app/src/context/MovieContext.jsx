import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [savedTitles, setSavedTitles] = useState(() => {
    const localData = localStorage.getItem('savedMovies');
    return localData ? JSON.parse(localData) : [];
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json')
      .then(response => {
        setMovies(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('savedMovies', JSON.stringify(savedTitles));
  }, [savedTitles]);

  const toggleSaveMovie = (title) => {
    setSavedTitles(prevSaved => 
      prevSaved.includes(title) 
        ? prevSaved.filter(t => t !== title) 
        : [...prevSaved, title]
    );
  };

  return (
    <MovieContext.Provider value={{ movies, savedTitles, toggleSaveMovie, loading }}>
      {children}
    </MovieContext.Provider>
  );
};