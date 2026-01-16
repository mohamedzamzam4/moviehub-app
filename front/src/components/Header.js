import React from 'react';
import { Film, Plus } from 'lucide-react';

export default function Header({ onAddClick }) {
  return (
    <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-purple-500 border-opacity-30">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Film className="w-10 h-10 text-purple-400" />
            <h1 className="text-3xl font-bold text-white">MovieHub</h1>
          </div>
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-all transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Ajouter un Film
          </button>
        </div>
      </div>
    </header>
  );
}