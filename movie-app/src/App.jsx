import React from 'react';
import { MovieProvider } from './context/MovieContext';
import { Navbar } from './components/Navbar';
import { MovieList } from './components/MovieList';
import './index.css';

function App() {
  return (
    <MovieProvider>
      <div className="dashboard-layout">
        <Navbar />
        <MovieList />
      </div>
    </MovieProvider>
  );
}

export default App;