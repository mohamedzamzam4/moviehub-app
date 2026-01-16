import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import SearchFilter from "./components/SearchFilter";
import MovieGrid from "./components/MovieGrid";
import MovieDetailModal from "./components/MovieDetailModal";
import AddMovieForm from "./components/AddMovieForm";

import { moviesAPI } from "./services/api";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterGenre, setFilterGenre] = useState("all");
  const [genres, setGenres] = useState(["all"]);
  const [error, setError] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  const loadMovies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let data;
      if (showFavorites) {
        data = await moviesAPI.getFavorites();
      } else {
        data = await moviesAPI.getAll(searchTerm, filterGenre);
      }
      setMovies(data);
    } catch (err) {
      setError("Erreur lors du chargement des films");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filterGenre, showFavorites]);

  const loadGenres = async () => {
    try {
      const genresList = await moviesAPI.getGenres();
      setGenres(["all", ...genresList]);
    } catch (err) {
      console.error("Erreur lors du chargement des genres:", err);
    }
  };

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  useEffect(() => {
    loadGenres();
  }, []);

  const handleToggleFavorite = async (id) => {
    try {
      await moviesAPI.toggleFavorite(id);
      setMovies(
        movies.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
      );
      if (selectedMovie && selectedMovie.id === id) {
        setSelectedMovie({
          ...selectedMovie,
          favorite: !selectedMovie.favorite,
        });
      }
    } catch (err) {
      console.error("Erreur lors de la mise à jour du favori:", err);
    }
  };

  const handleToggleFavorites = () => {
    const newShowFavorites = !showFavorites;
    setShowFavorites(newShowFavorites);
    if (newShowFavorites) {
      // Quand on active les favoris, on réinitialise la recherche et le filtre
      setSearchTerm("");
      setFilterGenre("all");
    }
  };

  const handleAddMovie = async (newMovie) => {
    try {
      const added = await moviesAPI.create(newMovie);
      setMovies([added, ...movies]);
      setShowAddForm(false);
      await loadGenres(); // Recharger les genres au cas où un nouveau genre est ajouté
    } catch (err) {
      console.error("Erreur lors de l'ajout du film:", err);
      alert("Erreur lors de l'ajout du film");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Header onAddClick={() => setShowAddForm(true)} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          genres={genres}
          filterGenre={filterGenre}
          onFilterChange={setFilterGenre}
          showFavorites={showFavorites}
          onToggleFavorites={handleToggleFavorites}
        />

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-white p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <MovieGrid
          movies={movies}
          loading={loading}
          onCardClick={setSelectedMovie}
          onToggleFavorite={handleToggleFavorite}
        />
      </div>

      {selectedMovie && (
        <MovieDetailModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {showAddForm && (
        <AddMovieForm
          onClose={() => setShowAddForm(false)}
          onAdd={handleAddMovie}
        />
      )}
    </div>
  );
}
