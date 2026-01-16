import React, { useState } from "react";
import { X } from "lucide-react";

export default function AddMovieForm({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    year: new Date().getFullYear(),
    genre: "Action",
    rating: 7.0,
    duration: 120,
    description: "",
    poster: "🎬",
  });

  const handleSubmit = () => {
    if (!formData.title || !formData.description) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }
    onAdd({ ...formData, favorite: false });
  };

  const posters = ["🎬", "🎭", "🎪", "🎨", "🎯", "🎲", "🎸", "🎺", "🎻", "🎮"];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-2xl max-w-md w-full p-8 relative max-h-[90vh] overflow-y-auto">
        {/* Bouton fermer */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <h2 className="text-2xl font-bold text-white mb-6">Nouveau Film</h2>

        <div className="space-y-4">
          {/* Sélection d'icône */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Icône</label>
            <div className="flex gap-2 flex-wrap">
              {posters.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({ ...formData, poster: p })}
                  className={`text-3xl p-2 rounded-lg transition-all ${
                    formData.poster === p
                      ? "bg-purple-600"
                      : "bg-white bg-opacity-10 hover:bg-opacity-20"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Titre */}
          <div>
            <label className="block text-gray-300 text-sm mb-2">Titre *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Année et Genre */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-2">Année</label>
              <input
                type="number"
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-2">Genre</label>
              <select
                value={formData.genre}
                onChange={(e) =>
                  setFormData({ ...formData, genre: e.target.value })
                }
                className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">-- Choisir un genre --</option>
                <option value="Action">Action</option>
                <option value="Science-Fiction">Science-Fiction</option>
                <option value="Drame">Drame</option>
                <option value="Crime">Crime</option>
                <option value="Comédie">Comédie</option>
                <option value="Horreur">Horreur</option>
                <option value="Romance">Romance</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Note (0-10)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.rating}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    rating: parseFloat(e.target.value),
                  })
                }
                className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Durée (min)
              </label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    duration: parseInt(e.target.value),
                  })
                }
                className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows="3"
              className="w-full px-4 py-2 bg-white bg-opacity-10 border border-purple-500 border-opacity-30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            Ajouter le Film
          </button>
        </div>
      </div>
    </div>
  );
}
