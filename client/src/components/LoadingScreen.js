export const LoadingScreen = () => {
  return `
    <div id="loading-screen" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-logo">
          INDONESIA<span>EXPLORER</span>
        </div>
        <div class="loading-bar-wrapper">
          <div id="loading-bar-fill" class="loading-bar-fill"></div>
        </div>
        <div id="loading-text" class="loading-text">Memuat Keindahan Nusantara... 0%</div>
      </div>
    </div>
  `;
};
