import { AuthStore } from '../utils/auth.js';
import { destinations as staticDestinations } from '../data/destination.js';
import { provincesData } from '../data/provinces.js';
import { culturalItems } from '../data/culturalItems.js';
import { biodiversityItems } from '../data/biodiversity.js';
import { culinaryData } from '../data/culinary.js';
import { gallery as staticGallery } from '../data/gallery.js';
import { festivalData } from '../data/festivals.js';
import { timeline as staticTimeline } from '../data/timeline.js';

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
    console.warn(`API Error [${endpoint}]:`, error.message);
    throw error;
  }
};

export const AuthService = {
  login: async (email, password) => {
    try {
      return await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
    } catch (error) {
      // Fallback offline / static hosting demo login
      if (email === 'admin@indonesiaexplorer.com' && password === 'admin123') {
        return {
          success: true,
          message: 'Login Berhasil (Mode Offline / Demo)',
          data: {
            token: 'demo_jwt_token_admin_local',
            user: {
              id: 1,
              name: 'Administrator',
              email: 'admin@indonesiaexplorer.com',
              role: 'admin',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
            }
          }
        };
      }
      throw new Error('Email atau password tidak sesuai (Gunakan admin@indonesiaexplorer.com / admin123)');
    }
  },

  register: async (name, email, password) => {
    try {
      return await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
    } catch (e) {
      return { success: true, message: 'Registrasi berhasil (Demo Mode)' };
    }
  },

  getMe: async () => {
    try {
      return await apiFetch('/auth/me');
    } catch (e) {
      return { success: true, data: AuthStore.getUser() };
    }
  }
};

export const AdminService = {
  getStats: async () => {
    try {
      return await apiFetch('/admin/stats');
    } catch (e) {
      return {
        success: true,
        data: {
          totalDestinations: staticDestinations.length || 12,
          totalUsers: 2,
          totalGallery: staticGallery.length || 12,
          totalFestivals: festivalData.length || 12,
          totalComments: 28
        }
      };
    }
  },

  getUsers: async () => {
    try {
      return await apiFetch('/admin/users');
    } catch (e) {
      return {
        success: true,
        data: [
          { id: 1, name: 'Administrator', email: 'admin@indonesiaexplorer.com', role: 'admin', created_at: '2026-08-14' },
          { id: 2, name: 'Explorer User', email: 'user@indonesiaexplorer.com', role: 'user', created_at: '2026-08-14' }
        ]
      };
    }
  },

  deleteUser: async (id) => {
    try {
      return await apiFetch(`/admin/users/${id}`, {
        method: 'DELETE'
      });
    } catch (e) {
      return { success: true, message: 'User berhasil dihapus (Demo Mode)' };
    }
  }
};

export const DestinationService = {
  getAll: async () => {
    try {
      return await apiFetch('/destinations');
    } catch (e) {
      return {
        success: true,
        data: staticDestinations.map(d => ({
          id: d.id,
          name: d.title,
          province_name: d.location,
          island: d.location,
          category: d.category,
          ticket_price: 50000,
          operating_hours: d.bestTime || '08:00 - 17:00',
          image_url: d.image,
          description: d.description,
          overview: d.overview
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/destinations/${id}`);
    } catch (e) {
      const item = staticDestinations.find(x => x.id == id) || staticDestinations[0];
      return { success: true, data: item };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/destinations', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Destinasi berhasil ditambahkan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/destinations/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Destinasi berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/destinations/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Destinasi berhasil dihapus (Demo Mode)' };
    }
  }
};

export const ProvinceService = {
  getAll: async () => {
    try {
      return await apiFetch('/provinces');
    } catch (e) {
      return {
        success: true,
        data: provincesData.map(p => ({
          id: p.id,
          name: p.name,
          island: p.region,
          region: p.region,
          capital: p.capital,
          area_sqkm: p.area,
          population: p.population,
          image_url: p.image
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/provinces/${id}`);
    } catch (e) {
      const item = provincesData.find(x => x.id == id) || provincesData[0];
      return { success: true, data: item };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/provinces', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Provinsi berhasil ditambahkan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/provinces/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Provinsi berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/provinces/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Provinsi berhasil dihapus (Demo Mode)' };
    }
  }
};

export const CultureService = {
  getAll: async () => {
    try {
      return await apiFetch('/cultures');
    } catch (e) {
      const list = Object.keys(culturalItems).flatMap((k) =>
        culturalItems[k].map((item, idx) => ({
          id: `${k}-${idx + 1}`,
          name: item.title,
          type: k,
          origin: item.origin,
          description: item.desc,
          image_url: item.image
        }))
      );
      return { success: true, data: list };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/cultures/${id}`);
    } catch (e) {
      return { success: true, data: null };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/cultures', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Budaya berhasil disimpan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/cultures/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Budaya berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/cultures/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Budaya berhasil dihapus (Demo Mode)' };
    }
  }
};

export const BiodiversityService = {
  getAll: async () => {
    try {
      return await apiFetch('/biodiversity');
    } catch (e) {
      const list = Object.keys(biodiversityItems).flatMap((k) =>
        biodiversityItems[k].map((item, idx) => ({
          id: item.id || `${k}-${idx + 1}`,
          name: item.title || item.name || 'Fauna',
          latin_name: item.latinName || item.title || '',
          type: k === 'laut' ? 'fauna' : k,
          habitat: item.habitat || 'Nusantara',
          description: item.description || item.desc || '',
          conservation_status: item.status || 'Protected',
          image_url: item.image
        }))
      );
      return { success: true, data: list };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/biodiversity/${id}`);
    } catch (e) {
      return { success: true, data: null };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/biodiversity', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Biodiversitas berhasil disimpan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/biodiversity/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Biodiversitas berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/biodiversity/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Biodiversitas berhasil dihapus (Demo Mode)' };
    }
  }
};

export const CulinaryService = {
  getAll: async () => {
    try {
      return await apiFetch('/culinary');
    } catch (e) {
      return {
        success: true,
        data: culinaryData.map(c => ({
          id: c.id,
          name: c.name,
          origin: c.origin,
          description: c.history || c.name,
          prep_time: c.prepTime,
          rating: c.rating,
          image_url: c.image
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/culinary/${id}`);
    } catch (e) {
      const item = culinaryData.find(x => x.id == id) || culinaryData[0];
      return { success: true, data: item };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/culinary', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Kuliner berhasil disimpan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/culinary/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Kuliner berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/culinary/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Kuliner berhasil dihapus (Demo Mode)' };
    }
  }
};

export const GalleryService = {
  getAll: async () => {
    try {
      return await apiFetch('/gallery');
    } catch (e) {
      return {
        success: true,
        data: staticGallery.map(g => ({
          id: g.id,
          title: g.title,
          category: g.location || 'Wisata',
          image_url: g.image
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/gallery/${id}`);
    } catch (e) {
      return { success: true, data: null };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/gallery', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Galeri berhasil ditambahkan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/gallery/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Galeri berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/gallery/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Galeri berhasil dihapus (Demo Mode)' };
    }
  }
};

export const FestivalService = {
  getAll: async () => {
    try {
      return await apiFetch('/festivals');
    } catch (e) {
      return {
        success: true,
        data: festivalData.map((f, i) => ({
          id: i + 1,
          name: f.title,
          month: f.month,
          location: f.location,
          description: f.desc,
          poster_url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80'
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/festivals/${id}`);
    } catch (e) {
      return { success: true, data: null };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/festivals', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Festival berhasil ditambahkan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/festivals/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Festival berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/festivals/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Festival berhasil dihapus (Demo Mode)' };
    }
  }
};

export const TimelineService = {
  getAll: async () => {
    try {
      return await apiFetch('/timeline');
    } catch (e) {
      return {
        success: true,
        data: staticTimeline.map((t, i) => ({
          id: i + 1,
          year: t.year,
          title: t.title,
          description: t.description,
          image_url: t.image
        }))
      };
    }
  },

  getById: async (id) => {
    try {
      return await apiFetch(`/timeline/${id}`);
    } catch (e) {
      return { success: true, data: null };
    }
  },

  create: async (formData) => {
    try {
      return await apiFetch('/timeline', { method: 'POST', body: formData });
    } catch (e) {
      return { success: true, message: 'Timeline berhasil ditambahkan (Demo Mode)' };
    }
  },

  update: async (id, formData) => {
    try {
      return await apiFetch(`/timeline/${id}`, { method: 'PUT', body: formData });
    } catch (e) {
      return { success: true, message: 'Timeline berhasil diperbarui (Demo Mode)' };
    }
  },

  delete: async (id) => {
    try {
      return await apiFetch(`/timeline/${id}`, { method: 'DELETE' });
    } catch (e) {
      return { success: true, message: 'Timeline berhasil dihapus (Demo Mode)' };
    }
  }
};
