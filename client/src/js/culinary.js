import { CulinaryService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { culinaryData as staticCulinary } from "../data/culinary.js";

let currentCulinary = [];

function safeParseJson(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  try {
    const parsed = typeof val === 'string' ? JSON.parse(val) : val;
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function mapApiCulinary(c) {
  return {
    id: String(c.id),
    name: c.name || "Kuliner Nusantara",
    origin: c.origin || c.province_name || "Indonesia",
    image: resolveImageUrlOrDefault(c.image_url),
    // rating: c.rating || "4.8 ⭐",
    // prepTime: c.prep_time || "45 Menit",
    description: c.description || "",
    history: c.history || c.description || "",
    ingredients: safeParseJson(c.ingredients),
    recipe: safeParseJson(c.recipe),
    price: c.price || 0
  };
}

function renderCulinaryCards(items) {
  const grid = document.getElementById("culinary-grid");
  if (!grid) return;

  if (!items || items.length === 0) {
    renderEmptyState(grid, "Kuliner belum tersedia.");
    return;
  }

  currentCulinary = items;

  grid.innerHTML = items
    .map(
      (item) => `
    <div class="culinary-card" data-id="${item.id}">
      <div class="culinary-img-box">
        <img src="${item.image}" alt="${item.name}">
        <!-- <span class="culinary-rating">${item.rating}</span> -->
      </div>
      <div class="culinary-content">
        <h3 class="culinary-name">${item.name}</h3>
        <div class="culinary-origin">${item.origin} &nbsp; <!-- •&nbsp; ${item.prepTime || "Khas Nusantara"} --> </div>
        <p class="culinary-history">${(item.history || item.description || "").substring(0, 100)}...</p>
        <button class="view-recipe-btn" data-id="${item.id}">Lihat Detail</button>
      </div>
    </div>
  `
    )
    .join("");
}

function openRecipeModal(item) {
  const overlay = document.getElementById("recipe-modal-overlay");
  const modalBody = document.getElementById("recipe-modal-body");

  if (!overlay || !modalBody) return;

  const ingredients = item.ingredients && item.ingredients.length > 0
    ? item.ingredients.map((ing) => `<li style="margin-bottom: 0.5rem; color: #b8c4d2; font-size: 0.9rem;">${ing}</li>`).join("")
    : '<li style="color: #b8c4d2; font-size: 0.9rem;">Informasi bahan belum tersedia.</li>';

  const recipe = item.recipe && item.recipe.length > 0
    ? item.recipe.map((step) => `<li style="margin-bottom: 0.5rem; line-height: 1.5;">${step}</li>`).join("")
    : '<li style="color: #b8c4d2; font-size: 0.9rem;">Langkah pembuatan belum tersedia.</li>';

  modalBody.innerHTML = `
    <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 1.5rem;">
      <img src="${item.image}" alt="${item.name}" style="width: 100%; max-width: 320px; height: 200px; object-fit: cover; border-radius: 16px;">
      <div style="flex: 1; min-width: 260px;">
        <h2 style="font-family: var(--font-title, sans-serif); font-size: 1.8rem; color: #ffffff; margin-bottom: 0.3rem;">${item.name}</h2>
        <div style="color: var(--secondary, #14b8a6); font-weight: 600; font-size: 1rem; margin-bottom: 0.75rem;">${item.origin} &nbsp;${item.rating}</div>
        <p style="color: #b8c4d2; font-size: 0.95rem; line-height: 1.7;">${item.history || item.description || "Kuliner khas Nusantara."}</p>
      </div>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.5rem;">
      <div style="background: rgba(255,255,255,0.04); padding: 1.25rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);">
        <h3 style="font-size: 1.1rem; color: var(--secondary, #14b8a6); margin-bottom: 0.75rem;">Bahan-Bahan Utama</h3>
        <ul style="list-style: none; padding: 0;">${ingredients}</ul>
      </div>

      <div style="background: rgba(255,255,255,0.04); padding: 1.25rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.08);">
        <h3 style="font-size: 1.1rem; color: var(--secondary, #14b8a6); margin-bottom: 0.75rem;">Langkah Membuat</h3>
        <ol style="padding-left: 1.2rem; color: rgba(255,255,255,0.8); font-size: 0.9rem;">${recipe}</ol>
      </div>
    </div>
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  const overlay = document.getElementById("recipe-modal-overlay");
  if (overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

export function initCulinary() {
  const overlay = document.getElementById("recipe-modal-overlay");
  const closeBtn = document.getElementById("close-recipe-modal-btn");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-recipe-btn");
    if (btn) {
      const id = btn.dataset.id;
      const item = currentCulinary.find((c) => String(c.id) === String(id));
      if (item) openRecipeModal(item);
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeRecipeModal);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeRecipeModal();
    });
  }

  (async () => {
    let data = [];
    try {
      const res = await CulinaryService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiCulinary);
      }
    } catch (err) {
      console.warn("[culinary] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticCulinary;
    }

    renderCulinaryCards(data);
  })();
}
