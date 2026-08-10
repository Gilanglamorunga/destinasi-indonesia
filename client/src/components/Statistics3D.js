export const Statistics3D = () => {
  return `
    <section class="stats3d-section section-padding" id="stats3d">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Visualisasi Data & Statistik</span>
          <h2 class="section-title">Indonesia dalam Angka & Grafik</h2>
          <p class="section-desc">Grafik interaktif pertumbuhan pariwisata, luas pulau, dan keanekaragaman etnis Nusantara.</p>
        </div>

        <div class="stats3d-grid">
          <div class="stats-card">
            <h3 class="chart-card-title">📈 Pertumbuhan Wisatawan (Juta Orang)</h3>
            <div class="chart-container">
              <canvas id="chart-tourism"></canvas>
            </div>
          </div>

          <div class="stats-card">
            <h3 class="chart-card-title">🏝️ Proporsi Luas Kepulauan Nusantara</h3>
            <div class="chart-container">
              <canvas id="chart-islands"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};
