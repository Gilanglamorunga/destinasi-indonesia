import { AuthStore } from '../utils/auth.js';

const getApiBaseUrl = () => {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, '');
  if (typeof window !== 'undefined' && (window.location?.hostname === 'localhost' || window.location?.hostname === '127.0.0.1')) {
    return 'http://localhost:5000/api/v1';
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/api/v1`;
  }
  return 'http://localhost:5000/api/v1';
};

const API_BASE_URL = getApiBaseUrl();

export const apiFetch = async (endpoint, options = {}) => {
  const token = AuthStore.getToken();

  const headers = {
    ...options.headers
  };

  if (options.body && !(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Gagal terhubung ke Server Backend (port 5000). Pastikan server Express sedang berjalan (`npm run dev` di folder server).');
    }
    throw error;
  }
};

export const AuthService = {
  login: async (email, password) => {
    return apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  register: async (name, email, password) => {
    return apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
  },

  getMe: async () => {
    return apiFetch('/auth/me');
  }
};

export const AdminService = {
  getStats: async () => {
    return apiFetch('/admin/stats');
  },

  getUsers: async () => {
    return apiFetch('/admin/users');
  },

  deleteUser: async (id) => {
    return apiFetch(`/admin/users/${id}`, {
      method: 'DELETE'
    });
  }
};

export const DestinationService = {
  getAll: async () => {
    return apiFetch('/destinations');
  },

  getById: async (id) => {
    return apiFetch(`/destinations/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/destinations', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/destinations/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/destinations/${id}`, {
      method: 'DELETE'
    });
  }
};

export const ProvinceService = {
  getAll: async () => {
    return apiFetch('/provinces');
  },

  getById: async (id) => {
    return apiFetch(`/provinces/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/provinces', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/provinces/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/provinces/${id}`, {
      method: 'DELETE'
    });
  }
};

export const CultureService = {
  getAll: async () => {
    return apiFetch('/cultures');
  },

  getById: async (id) => {
    return apiFetch(`/cultures/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/cultures', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/cultures/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/cultures/${id}`, {
      method: 'DELETE'
    });
  }
};

export const BiodiversityService = {
  getAll: async () => {
    return apiFetch('/biodiversity');
  },

  getById: async (id) => {
    return apiFetch(`/biodiversity/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/biodiversity', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/biodiversity/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/biodiversity/${id}`, {
      method: 'DELETE'
    });
  }
};

export const CulinaryService = {
  getAll: async () => {
    return apiFetch('/culinary');
  },

  getById: async (id) => {
    return apiFetch(`/culinary/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/culinary', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/culinary/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/culinary/${id}`, {
      method: 'DELETE'
    });
  }
};

export const GalleryService = {
  getAll: async () => {
    return apiFetch('/gallery');
  },

  getById: async (id) => {
    return apiFetch(`/gallery/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/gallery', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/gallery/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/gallery/${id}`, {
      method: 'DELETE'
    });
  }
};

export const FestivalService = {
  getAll: async () => {
    return apiFetch('/festivals');
  },

  getById: async (id) => {
    return apiFetch(`/festivals/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/festivals', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/festivals/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/festivals/${id}`, {
      method: 'DELETE'
    });
  }
};

export const TimelineService = {
  getAll: async () => {
    return apiFetch('/timeline');
  },

  getById: async (id) => {
    return apiFetch(`/timeline/${id}`);
  },

  create: async (formData) => {
    return apiFetch('/timeline', {
      method: 'POST',
      body: formData
    });
  },

  update: async (id, formData) => {
    return apiFetch(`/timeline/${id}`, {
      method: 'PUT',
      body: formData
    });
  },

  delete: async (id) => {
    return apiFetch(`/timeline/${id}`, {
      method: 'DELETE'
    });
  }
};

