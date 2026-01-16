import React from "react";
import { Search, Heart } from "lucide-react";

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  genres,
  filterGenre,
  onFilterChange,
  showFavorites,
  onToggleFavorites,
}) {
  return (
    <div className="mb-8 space-y-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-white bg-opacity-10 backdrop-blur-md border border-purple-500 border-opacity-30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={onToggleFavorites}
          className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
            showFavorites
              ? "bg-red-600 text-white"
              : "bg-white bg-opacity-10 text-gray-300 hover:bg-opacity-20"
          }`}
        >
          <Heart className={`w-4 h-4 ${showFavorites ? "fill-current" : ""}`} />
          Favoris
        </button>

        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => onFilterChange(genre)}
            className={`px-4 py-2 rounded-lg transition-all ${
              filterGenre === genre && !showFavorites
                ? "bg-purple-600 text-white"
                : "bg-white bg-opacity-10 text-gray-300 hover:bg-opacity-20"
            }`}
          >
            {genre === "all" ? "Tous" : genre}
          </button>
        ))}
      </div>
    </div>
  );
}
