import { apiFetch } from '../services/api.js';

/**
 * FetchData helper: mengambil data dari API dengan fallback ke data statis.
 *
 * @param {Function} apiCall - Sebuah fungsi yang memanggil service API (mis. () => DestinationService.getAll())
 * @param {Function} getStaticData - Fungsi yang mengembalikan data statis (mis. () => destinations)
 * @param {Function} mapApiToStatic - Fungsi untuk mengubah data API menjadi format yang siap dirender (opsional)
 * @returns {Promise<Array>} - Data hasil, baik dari API maupun fallback statis
 */
export async function fetchWithFallback(apiCall, getStaticData, mapApiToStatic) {
  try {
    const res = await apiCall();
    const data = res?.data || [];
    if (Array.isArray(data) && data.length > 0) {
      return mapApiToStatic ? data.map(mapApiToStatic) : data;
    }
  } catch (err) {
    console.warn('[fallback] API gagal, pakai data statis:', err.message);
  }
  const staticData = getStaticData();
  return Array.isArray(staticData) ? staticData : [];
}

/**
 * Helper untuk mengecek & menangani render kosong.
 * @param {HTMLElement} container
 * @param {string} message
 */
export function renderEmptyState(container, message = 'Data belum tersedia.') {
  if (container) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
        <div style="font-size:2.5rem; margin-bottom:0.75rem;">🗂️</div>
        <p>${message}</p>
      </div>
    `;
  }
}
