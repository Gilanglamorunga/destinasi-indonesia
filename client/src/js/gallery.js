import { GalleryService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { gallery as staticGallery } from "../data/gallery.js";

const SIZES = ["tall", "wide", "medium"];

function mapApiGallery(g, index) {
  return {
    id: g.id,
    title: g.title || "Gallery",
    location: g.category || "Indonesia",
    image: resolveImageUrlOrDefault(g.image_url),
    size: SIZES[index % SIZES.length]
  };
}

function renderGalleryItems(items) {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  if (!items || items.length === 0) {
    renderEmptyState(grid, "Galeri belum tersedia.");
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
    <div class="gallery-item ${item.size}">
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="gallery-overlay">
        <div class="gallery-info">
          <span class="gallery-location">${item.location}</span>
          <h3>${item.title}</h3>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

export function initGallery() {
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector(".lightbox-image");
  const captionTitle = document.querySelector(".lightbox-caption h3");
  const captionLocation = document.querySelector(".lightbox-caption p");

  function bindLightbox() {
    document.querySelectorAll(".gallery-item").forEach((card) => {
      card.addEventListener("click", () => {
        const image = card.querySelector("img");
        const title = card.querySelector("h3");
        const location = card.querySelector(".gallery-location");

        if (lightboxImage && image) lightboxImage.src = image.src;
        if (captionTitle && title) captionTitle.textContent = title.textContent;
        if (captionLocation && location) captionLocation.textContent = location.textContent;
        if (lightbox) lightbox.classList.add("show");
      });
    });
  }

  const closeBtn = document.querySelector(".lightbox-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => lightbox && lightbox.classList.remove("show"));
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("show");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox) lightbox.classList.remove("show");
  });

  (async () => {
    let data = [];
    try {
      const res = await GalleryService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiGallery);
      }
    } catch (err) {
      console.warn("[gallery] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticGallery;
    }

    renderGalleryItems(data);
    bindLightbox();
  })();
}
