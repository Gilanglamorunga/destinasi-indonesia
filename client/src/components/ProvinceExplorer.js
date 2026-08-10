export const ProvinceExplorer = () => {
  return `
    <section class="province-section section-padding" id="provinces">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Jelajah 38 Provinsi</span>
          <h2 class="section-title">Eksplorasi Provinsi Nusantara</h2>
          <p class="section-desc">Temukan kekayaan budaya, destinasi khas, dan fakta unik di setiap provinsi Indonesia.</p>
        </div>

        <div class="province-wrapper">
          <div class="province-selector" id="province-selector">
            <!-- Tabs diisi via JS -->
          </div>

          <div class="province-display-card" id="province-display-card">
            <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
              <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
              <p>Memuat provinsi...</p>
            </div>
        </div>
    </section>
  `;
};
