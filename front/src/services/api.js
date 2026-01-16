
const API_URL = 'http://localhost:3001/api';

const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erreur serveur');
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const moviesAPI = {
  getAll: async (search = '', genre = '') => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (genre && genre !== 'all') params.append('genre', genre);
    
    const queryString = params.toString();
    return fetchAPI(`/movies${queryString ? `?${queryString}` : ''}`);
  },

  getOne: async (id) => {
    return fetchAPI(`/movies/${id}`);
  },

  create: async (movieData) => {
    return fetchAPI('/movies', {
      method: 'POST',
      body: JSON.stringify(movieData),
    });
  },

  update: async (id, movieData) => {
    return fetchAPI(`/movies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(movieData),
    });
  },

  toggleFavorite: async (id) => {
    return fetchAPI(`/movies/${id}/favorite`, {
      method: 'PATCH',
    });
  },

  delete: async (id) => {
    return fetchAPI(`/movies/${id}`, {
      method: 'DELETE',
    });
  },

  getFavorites: async () => {
    return fetchAPI('/movies/favorites');
  },

  getGenres: async () => {
    return fetchAPI('/movies/genres');
  },
};

export default moviesAPI;