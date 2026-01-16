import { useEffect, useState } from "react";
import { moviesAPI } from "../services/api";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const data = await moviesAPI.getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error("Erreur chargement favoris", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (id) => {
    try {
      await moviesAPI.toggleFavorite(id);
      fetchFavorites(); // Recharger les favoris après la modification
    } catch (error) {
      console.error("Erreur lors de la modification du favori:", error);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  if (loading) {
    return <p className="text-gray-400">Chargement des favoris...</p>;
  }

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-purple-400 mb-6">
        ❤️ Mes Favoris
      </h2>

      {favorites.length === 0 ? (
        <p className="text-gray-400">Aucun film en favoris</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favorites.map((movie) => (
            <div
              key={movie.id}
              className="bg-black/40 p-5 rounded-xl border border-purple-500/30 shadow-lg"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-white font-semibold text-lg">
                  {movie.title}
                </h3>
                <button
                  onClick={() => toggleFavorite(movie.id)}
                  className="text-red-500 text-xl hover:scale-110 transition"
                  title="Retirer des favoris"
                >
                  ❤️
                </button>
              </div>

              <p className="text-gray-400 text-sm mt-1">{movie.genre}</p>
              <p className="text-gray-500 text-xs mt-2">
                ⭐ {movie.rating} • ⏱ {movie.duration} min
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
