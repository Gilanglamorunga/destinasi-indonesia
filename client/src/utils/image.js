// Helper untuk normalisasi URL gambar
// - Mengubah "/uploads/..." menjadi URL server yang benar
// - Mengembalikan file aset statis frontend (/assets/...) apa adanya
// - Mengembalikan URL lain (http/https/data/blob) apa adanya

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
  return '';
};

const API_BASE_URL = getApiBaseUrl();

export function resolveImageUrl(url) {
  if (!url) return null;
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // 1. Full URLs (http/https) atau Data/Blob URIs -> kembalikan langsung
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  // 2. Aset Statis Frontend Vite (/assets/...) -> JANGAN pernah diprefix dengan API_BASE_URL
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('assets/')) {
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  }

  // 3. Upload dari Backend Express (/uploads/...) -> prefix dengan URL Backend API jika ada
  if (trimmed.startsWith('/uploads/') || trimmed.startsWith('uploads/')) {
    const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    return API_BASE_URL ? `${API_BASE_URL}${cleanPath}` : cleanPath;
  }

  return trimmed;
}

// Small SVG placeholder data URI used when no image is available.
const DEFAULT_PLACEHOLDER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%231e293b'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='Arial' font-size='16'>Indonesia Explorer</text></svg>";

export function resolveImageUrlOrDefault(url, fallback) {
  const resolved = resolveImageUrl(url);
  if (resolved && String(resolved).trim() !== '') return resolved;
  const fallbackResolved = resolveImageUrl(fallback);
  if (fallbackResolved && String(fallbackResolved).trim() !== '') return fallbackResolved;
  return DEFAULT_PLACEHOLDER;
}
