// Helper untuk normalisasi URL gambar
// - Mengubah "/uploads/..." menjadi URL server yang benar
// - Mengembalikan URL lain (http/https) apa adanya

const getApiBaseUrl = () => {
  const configured = import.meta.env.VITE_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/api\/v1\/?$/, '').replace(/\/$/, '');
  }
  if (typeof window !== 'undefined' && (window.location?.hostname === 'localhost' || window.location?.hostname === '127.0.0.1')) {
    return 'http://localhost:5000';
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'http://localhost:5000';
};

const API_BASE_URL = getApiBaseUrl();

export function resolveImageUrl(url) {
  if (!url) return null;
  if (typeof url !== 'string') return null;
  if (url.startsWith('/uploads') || url.startsWith('/assets')) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

// Small SVG placeholder data URI used when no image is available.
const DEFAULT_PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-family='Arial' font-size='20'>No image</text></svg>";

export function resolveImageUrlOrDefault(url, fallback) {
  const resolved = resolveImageUrl(url);
  if (resolved && String(resolved).trim() !== '') return resolved;
  if (fallback && String(fallback).trim() !== '') return fallback;
  return DEFAULT_PLACEHOLDER;
}
