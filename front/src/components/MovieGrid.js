import React from 'react';
import MovieCard from './MovieCard';

export default function MovieGrid({ movies, loading, onCardClick, onToggleFavorite }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-xl">Aucun film trouvé</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onCardClick={onCardClick}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}