import { CultureService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { cultures as staticCultures } from "../data/culture.js";

function mapApiCulture(c) {
  return {
    id: c.id,
    title: c.name,
    province: c.province_name || 'Indonesia',
    image: resolveImageUrlOrDefault(c.image_url),
    description: c.description || ''
  };
}

function renderCultureItems(cultures) {
  const container = document.getElementById("culture-list");
  if (!container) return;

  if (!cultures || cultures.length === 0) {
    renderEmptyState(container, 'Data budaya belum tersedia.');
    return;
  }

  container.innerHTML = cultures
    .map(
      (item, index) => `
      <article class="culture-item ${index % 2 === 1 ? "reverse" : ""}">
        <div class="culture-image">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="culture-content">
          <span class="culture-province">📍 ${item.province}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");
}

export function initCulture() {
  (async () => {
    let data = [];
    try {
      const res = await CultureService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiCulture);
      }
    } catch (err) {
      console.warn('[culture] API gagal, menggunakan data statis:', err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticCultures;
    }

    renderCultureItems(data);
  })();
}
