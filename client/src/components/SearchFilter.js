export const SearchFilter = () => {
  const categories = ["Semua", "Pantai", "Gunung", "Danau", "Pulau", "Budaya", "Sejarah", "UNESCO"];
  
  return `
    <div class="search-filter-container container" id="search-filter-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input 
          type="text" 
          id="destination-search-input" 
          placeholder="Cari destinasi impianmu... (misal: Danau Toba, Borobudur, Raja Ampat)" 
          autocomplete="off"
        />
        <button id="clear-search-btn" class="clear-btn" style="display: none;">✕</button>
      </div>

      <div class="filter-categories" id="filter-categories-wrapper">
        ${categories.map((cat, idx) => `
          <button 
            class="filter-btn ${idx === 0 ? 'active' : ''}" 
            data-category="${cat}"
          >
            ${cat}
          </button>
        `).join('')}
      </div>
    </div>
  `;
};
