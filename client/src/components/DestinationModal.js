export const DestinationModal = () => {
  return `
    <div id="destination-modal-overlay" class="modal-overlay">
      <div class="modal-container">
        <button id="close-modal-btn" class="modal-close-btn">&times;</button>
        <div id="modal-content-body" class="modal-content">
          <!-- Dynamic Content Injected via JS -->
        </div>
      </div>
    </div>
  `;
};
