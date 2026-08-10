import { ProvinceService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { provincesData as staticProvinces } from "../data/provinces.js";

let currentProvinces = [];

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

function mapApiProvince(p) {
  const parsedSpots = safeParseJson(p.spots);
  const parsedCulinary = safeParseJson(p.culinary);

  return {
    id: String(p.id),
    name: p.name || "Provinsi",
    capital: p.capital || "Ibu Kota",
    region: p.region || p.island || "Indonesia",
    image: resolveImageUrlOrDefault(p.image_url),
    area: p.area_sqkm ? `${Number(p.area_sqkm).toLocaleString("id-ID")} km²` : "-",
    population: p.population ? `${Number(p.population).toLocaleString("id-ID")} jiwa` : "-",
    spots: parsedSpots,
    culinary: Array.isArray(parsedCulinary) ? parsedCulinary.join(", ") : (p.culinary || ""),
    description: p.description || ""
  };
}

function renderProvince(prov) {
  const container = document.getElementById("province-display-card");
  if (!container) return;

  if (!prov) {
    renderEmptyState(container, "Data provinsi belum tersedia.");
    return;
  }

  container.style.opacity = "0";
  setTimeout(() => {
    container.innerHTML = `
      <div class="province-img-box">
        <img src="${prov.image || ""}" alt="${prov.name}" loading="lazy">
      </div>
      <div class="province-info-box">
        <div>
          <h3 class="prov-title">${prov.name}</h3>
          <div class="prov-meta">📍 Ibu Kota: ${prov.capital} &nbsp;•&nbsp; Wilayah: ${prov.region}</div>
          <p style="color: #b8c4d2; line-height: 1.7; font-size: 0.95rem; margin-bottom: 1rem;">
            ${prov.description || "Provinsi indah di kepulauan Nusantara Indonesia."}
          </p>
        </div>

        <div class="prov-stats">
          <div class="prov-stat-item">
            <label>Luas Wilayah</label>
            <span>📐 ${prov.area}</span>
          </div>
          <div class="prov-stat-item">
            <label>Estimasi Penduduk</label>
            <span>👥 ${prov.population}</span>
          </div>

        ${prov.spots && prov.spots.length > 0 ? `
          <div style="grid-column: span 2;">
            <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--secondary, #14b8a6); font-weight: 700; margin-bottom: 0.5rem; letter-spacing: 0.05em;">Wisata Populer</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${prov.spots.map((s) => `<span style="background: rgba(20,184,166,0.1); border: 1px solid rgba(20,184,166,0.25); color: #e2e8f0; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.82rem;">🏝️ ${s}</span>`).join("")}
            </div>
          </div>
        ` : ""}

        ${prov.culinary ? `
          <div style="grid-column: span 2;">
            <h4 style="font-size: 0.85rem; text-transform: uppercase; color: var(--secondary, #14b8a6); font-weight: 700; margin-bottom: 0.4rem; letter-spacing: 0.05em;">Kuliner Khas</h4>
            <p style="font-size: 0.88rem; color: #b8c4d2;">🍲 ${prov.culinary}</p>
          </div>
        ` : ""}
      </div>
    `;
    container.style.opacity = "1";
    container.style.transition = "opacity 0.3s ease";
  }, 150);
}

function renderTabs() {
  const selector = document.getElementById("province-selector");
  if (!selector) return;

  if (!currentProvinces || currentProvinces.length === 0) {
    selector.innerHTML = `<p style="color: var(--text-muted, #b8c4d2); padding: 1rem;">Provinsi belum tersedia.</p>`;
    return;
  }

  selector.innerHTML = currentProvinces
    .map(
      (prov, idx) => `
    <button 
      class="province-tab-btn ${idx === 0 ? "active" : ""}" 
      data-id="${prov.id}"
    >
      ${prov.name}
    </button>
  `
    )
    .join("");

  const tabBtns = document.querySelectorAll(".province-tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const prov = currentProvinces.find((p) => String(p.id) === String(btn.dataset.id));
      if (prov) renderProvince(prov);
    });
  });

  if (currentProvinces.length > 0) {
    renderProvince(currentProvinces[0]);
  }
}

export function initProvinceExplorer() {
  (async () => {
    let data = [];
    try {
      const res = await ProvinceService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiProvince);
      }
    } catch (err) {
      console.warn("[province] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticProvinces;
    }

    currentProvinces = data;
    renderTabs();
  })();
}
