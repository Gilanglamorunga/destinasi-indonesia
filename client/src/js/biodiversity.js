import { BiodiversityService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { biodiversityCategories as staticCategories, biodiversityItems as staticItems } from "../data/biodiversity.js";

function getTypeIcon(type) {
  if (type === "flora") return "flora";
  return "fauna";
}

function mapApiBiodiversity(b) {
  const type = b.type || "fauna";
  return {
    id: String(b.id),
    name: b.name || "Unknown",
    latinName: b.latin_name || "",
    habitat: b.habitat || "Indonesia",
    status: b.conservation_status || "Protected",
    image: resolveImageUrlOrDefault(b.image_url),
    fact: b.fact || b.description || "",
    icon: b.icon || (type === "flora" ? "🌿" : "🐾"),
    type,
    categoryId: b.category_id || (type === "flora" ? "flora" : "mamalia")
  };
}

function categorizeApiItems(items) {
  const categories = [
    { id: "mamalia", label: "Mamalia", icon: "🦁" },
    { id: "reptil", label: "Reptil", icon: "🦎" },
    { id: "burung", label: "Burung", icon: "🦜" },
    { id: "laut", label: "Hayati Laut", icon: "🐠" },
    { id: "flora", label: "Flora", icon: "🌿" }
  ];

  return categories.map(cat => ({
    ...cat,
    items: items.filter(i => i.categoryId === cat.id || (cat.id === 'fauna' && i.type === 'fauna') || (cat.id === 'flora' && i.type === 'flora'))
  })).filter(cat => cat.items.length > 0);
}

export function initBiodiversity() {
  const container = document.getElementById("biodiversity-grid-container");
  if (!container) return;

  function renderTabs(categories) {
    const tabsWrap = document.querySelector(".culture-tabs");
    if (!tabsWrap) return;

    const icons = { mamalia: "🦁", reptil: "🦎", burung: "🦜", laut: "🐠", fauna: "🐾", flora: "🌿" };

    tabsWrap.innerHTML = categories
      .map(
        (cat, idx) => `
      <button 
        class="culture-tab-btn ${idx === 0 ? "active" : ""}" 
        data-category="${cat.id}"
      >
        ${icons[cat.id] || (cat.icon === "flora" ? "🌿" : "🐾")} ${cat.label}
      </button>
    `
      )
      .join("");

    const tabBtns = document.querySelectorAll(".culture-tab-btn");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCategory(categories, btn.dataset.category);
      });
    });

    if (categories.length > 0) {
      renderCategory(categories, categories[0].id);
    }
  }

  function renderCategory(categories, catId) {
    if (!container) return;
    const cat = categories.find((c) => c.id === catId);
    const items = cat ? cat.items || [] : [];

    if (items.length === 0) {
      renderEmptyState(container, "Belum ada data untuk kategori ini.");
      return;
    }

    container.innerHTML = items
      .map(
        (item) => `
      <div class="culture-item-card">
        <div class="culture-item-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="culture-item-info">
          <h3 class="culture-item-title">${item.name}</h3>
          <div class="culture-item-origin">📍 ${item.habitat}</div>
          <p class="culture-item-desc">${item.latinName ? `<em>${item.latinName}</em> — ` : ""}${item.fact}</p>
          <div style="margin-top: 0.75rem;">
            <span class="bio-status-badge">🔴 ${item.status}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  (async () => {
    let data = [];
    try {
      const res = await BiodiversityService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiBiodiversity);
      }
    } catch (err) {
      console.warn("[biodiversity] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis (format berbeda: object per kategori)
    if (data.length === 0) {
      const allCategories = staticCategories.map(cat => ({
        ...cat,
        items: staticItems[cat.id] || []
      }));
      renderTabs(allCategories);
      return;
    }

    renderTabs(categorizeApiItems(data));
  })();
}
