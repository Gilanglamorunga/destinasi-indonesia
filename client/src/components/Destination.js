import { categories } from "../data/destination.js";

export function Destination() {
  return `
    <section class="destination" id="destination">
      <div class="container">
        
        <!-- Header -->
        <div class="section-header" data-aos="fade-up">
          <span class="section-tag">
            🌴 Popular Destinations
          </span>
          <h2>
            Jelajahi Surga Wisata Indonesia
          </h2>
          <p>
            Temukan destinasi terbaik dengan panorama alam, budaya, dan pengalaman tak terlupakan dari Sabang sampai Merauke.
          </p>
        </div>

        <!-- Realtime Search Bar (Phase 11) & Category Filter (Phase 12) -->
        <div class="destination-controls" data-aos="fade-up" data-aos-delay="100">
          
          <!-- Search Box -->
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              id="destination-search-input" 
              placeholder="Cari destinasi (misal: Komodo, Bromo, Bali)..."
              autocomplete="off"
            />
            <button id="search-clear-btn" class="search-clear-btn hidden" title="Hapus pencarian">✕</button>
          </div>

          <!-- Filter Pills -->
          <div class="filter-pills" id="category-filter-pills">
            ${categories
              .map(
                (cat, index) => `
                <button 
                  class="filter-pill ${index === 0 ? "active" : ""}" 
                  data-category="${cat}"
                >
                  ${cat}
                </button>
              `
              )
              .join("")}
          </div>

        </div>

<!-- Search Status Bar -->
        <div class="search-status-bar" id="search-status-bar">
          <span id="results-count-text">Menampilkan <strong>0</strong> destinasi populer</span>
        </div>

        <!-- Destination Grid (diisi via JS) -->
        <div class="destination-grid" id="destination-grid">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat destinasi...</p>
          </div>
        </div>

        <!-- Empty State -->
        <div class="destination-empty-state hidden" id="destination-empty-state">
          <div class="empty-icon">🏝️</div>
          <h3>Destinasi tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori "Semua" untuk melihat destinasi menarik lainnya.</p>
          <button class="reset-filter-btn" id="reset-filter-btn">Reset Filter & Pencarian</button>
        </div>

      </div>

    </section>
  `;
}