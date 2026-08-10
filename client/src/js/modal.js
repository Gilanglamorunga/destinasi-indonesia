import { currentDestinations } from "./destination";
import defaultImg from "../assets/images/destinations/raja-ampat.jpg";

export function openDestinationModal(destData) {
  const overlay = document.getElementById("destination-modal-overlay");
  const modalBody = document.getElementById("modal-content-body");

  if (!overlay || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-hero">
      <img src="${destData.image}" alt="${destData.title}">
      <div class="modal-hero-overlay">
        <h2 class="modal-title">${destData.title}</h2>
        <div class="modal-subtitle">📍 ${destData.location} &nbsp;•&nbsp; ⭐ ${destData.rating || '4.9'} / 5.0</div>
      </div>
    </div>

    <div class="modal-body">
      <div>
        <h3 class="modal-section-title">Overview Destinasi</h3>
        <p style="line-height: 1.7; color: rgba(255,255,255,0.85); font-size: 1rem;">
          ${destData.overview || destData.description || 'Destinasi wisata kebanggaan Indonesia dengan pemandangan alam dan nilai kebudayaan yang tinggi.'}
        </p>
      </div>

      <div class="modal-grid-info">
        <div class="info-item">
          <span class="label">Waktu Terbaik</span>
          <span class="value">🗓️ ${destData.bestTime || 'Sepanjang Tahun'}</span>
        </div>
        <div class="info-item">
          <span class="label">Estimasi Budget</span>
          <span class="value">💰 ${destData.budget || 'Rp 2.000.000 - Rp 10.000.000'}</span>
        </div>
        <div class="info-item">
          <span class="label">Kategori</span>
          <span class="value">🏷️ ${destData.category || 'Wisata'}</span>
        </div>
      </div>

      ${destData.activities?.length ? `
        <div>
          <h3 class="modal-section-title">Aktivitas Populer</h3>
          <ul class="modal-list">
            ${destData.activities.map(act => `<li>🎯 ${act}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${destData.culinary?.length ? `
        <div>
          <h3 class="modal-section-title">Kuliner Khas</h3>
          <ul class="modal-list">
            ${destData.culinary.map(cul => `<li>🍲 ${cul}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${destData.highlights?.length ? `
        <div>
          <h3 class="modal-section-title">Highlight Utama</h3>
          <ul class="modal-list">
            ${destData.highlights.map(hl => `<li>✨ ${hl}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${destData.transport ? `
        <div>
          <h3 class="modal-section-title">Akses Transportasi</h3>
          <p style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06); font-size: 0.95rem; color: rgba(255,255,255,0.8);">
            ✈️ ${destData.transport}
          </p>
        </div>
      ` : ''}
    </div>
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

export function closeDestinationModal() {
  const overlay = document.getElementById("destination-modal-overlay");
  if (overlay) {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

export function initModal() {
  const overlay = document.getElementById("destination-modal-overlay");
  const closeBtn = document.getElementById("close-modal-btn");

  if (closeBtn) {
    closeBtn.addEventListener("click", closeDestinationModal);
  }

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeDestinationModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDestinationModal();
    }
  });

  // Attach click listeners to cards and explore buttons dynamically
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".destination-card, .island-card, .btn-explore-modal");
    if (card) {
      const destId = card.dataset.id;
      const title = card.dataset.title || card.querySelector(".destination-title, h3")?.textContent;
      
let item = currentDestinations.find(d => d.id == destId || d.title.toLowerCase() === (title || "").toLowerCase());
      
      if (!item && title) {
        item = {
          title: title,
          location: card.dataset.location || "Indonesia",
          rating: card.dataset.rating || "4.8",
          image: card.dataset.image || card.querySelector("img")?.src || defaultImg,
          description: card.dataset.desc || "Destinasi indah di Nusantara.",
          bestTime: "Mei - Oktober",
          budget: "Rp 3.000.000 - Rp 12.000.000",
          category: "Wisata Populer",
          activities: ["Eksplorasi Alam & Pemandangan", "Fotografi Panorama", "Kuliner Khas Daerah"],
          culinary: ["Kuliner Khas Lokal", "Minuman Rempah"],
          transport: "Dapat dijangkau via jalur udara dan darat."
        };
      }

      if (item) {
        openDestinationModal(item);
      }
    }
  });
}
