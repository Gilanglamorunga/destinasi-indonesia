export const Culinary = () => {
  return `
    <section class="culinary-section section-padding" id="culinary">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Kuliner Khas Nusantara</span>
          <h2 class="section-title">Cita Rasa Autentik Indonesia</h2>
          <p class="section-desc">Nikmati kelezatan warisan hidangan tradisional bertabur rempah kaya aroma dan sejarah.</p>
        </div>

        <div class="culinary-grid" id="culinary-grid">
          <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
            <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
            <p>Memuat kuliner...</p>
          </div>
        </div>
      </div>

      <!-- Recipe Modal Overlay -->
      <div id="recipe-modal-overlay" class="modal-overlay">
        <div class="modal-container">
          <button id="close-recipe-modal-btn" class="modal-close-btn">&times;</button>
          <div id="recipe-modal-body" class="modal-content" style="padding: 2rem;">
            <!-- Dynamic Recipe Content -->
          </div>
        </div>
      </div>
    </section>
  `;
};
