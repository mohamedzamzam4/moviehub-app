import React from 'react';
import { X, Star, Clock, Heart } from 'lucide-react';

export default function MovieDetailModal({ movie, onClose, onToggleFavorite }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl max-w-2xl w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        
        <div className="text-center mb-6">
          <div className="text-8xl mb-4">{movie.poster}</div>
          <h2 className="text-3xl font-bold text-white mb-2">{movie.title}</h2>
          <p className="text-purple-300">{movie.year} • {movie.genre}</p>
        </div>
        
        <div className="flex justify-center gap-8 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-2xl font-bold text-white">{movie.rating}</span>
            </div>
            <p className="text-gray-400 text-sm">Note</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="w-5 h-5 text-white" />
              <span className="text-2xl font-bold text-white">{movie.duration}</span>
            </div>
            <p className="text-gray-400 text-sm">Minutes</p>
          </div>
        </div>
        
        <p className="text-gray-300 leading-relaxed mb-6">{movie.description}</p>
        
        <button
          onClick={() => onToggleFavorite(movie.id)}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2 transition-all"
        >
          <Heart className={movie.favorite ? 'fill-current' : ''} />
          {movie.favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
      </div>
    </div>
  );
}