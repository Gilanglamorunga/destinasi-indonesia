import { culturalCategories, culturalItems } from "../data/culturalItems";

export const CultureExplorer = () => {
  return `
    <section class="culture-explorer-section section-padding" id="culture-explorer">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Warisan Budaya Nusantara</span>
          <h2 class="section-title">Pesona Kebudayaan Indonesia</h2>
          <p class="section-desc">Eksplorasi Rumah Adat, Tarian, Pakaian, Senjata Tradisional, Musik, dan Bahasa dari Sabang sampai Merauke.</p>
        </div>

        <div class="culture-tabs">
          ${culturalCategories.map((cat, idx) => `
            <button 
              class="culture-tab-btn ${idx === 0 ? 'active' : ''}" 
              data-category="${cat.id}"
            >
              <span>${cat.icon}</span> ${cat.label}
            </button>
          `).join('')}
        </div>

        <div class="culture-grid" id="culture-grid-container">
          <!-- Injected via JS -->
        </div>
      </div>
    </section>
  `;
};
