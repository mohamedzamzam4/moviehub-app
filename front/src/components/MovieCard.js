import React from 'react';
import { Star, Clock, Heart } from 'lucide-react';

export default function MovieCard({ movie, onCardClick, onToggleFavorite }) {
  return (
    <div
      className="bg-white bg-opacity-10 backdrop-blur-md border border-purple-500 border-opacity-30 rounded-xl overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl cursor-pointer"
      onClick={() => onCardClick(movie)}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="text-6xl">{movie.poster}</div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(movie.id);
            }}
            className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-all"
          >
            <Heart
              className={`w-6 h-6 ${
                movie.favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
              }`}
            />
          </button>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">{movie.title}</h3>
        <p className="text-purple-300 text-sm mb-3">
          {movie.year} • {movie.genre}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-gray-300">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{movie.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{movie.duration} min</span>
          </div>
        </div>
        
        <p className="text-gray-400 text-sm mt-4 line-clamp-2">
          {movie.description}
        </p>
      </div>
    </div>
  );
}