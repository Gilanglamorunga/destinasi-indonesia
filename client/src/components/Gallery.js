export function Gallery() {
  return `
<section class="gallery" id="gallery">

  <div class="container">

    <div class="section-header">

      <span class="section-tag">
        📸 Gallery Indonesia
      </span>

      <h2>
        Keindahan Nusantara dari Barat hingga Timur
      </h2>

      <p>
        Jelajahi pesona alam, budaya, dan sejarah Indonesia melalui
        koleksi foto pilihan dari berbagai penjuru Nusantara.
      </p>

    </div>

    <div class="gallery-grid" id="gallery-grid">
      <div style="text-align:center; padding:3rem 1rem; color:var(--text-muted, #b8c4d2);">
        <div style="font-size:2.5rem; margin-bottom:0.75rem;">⏳</div>
        <p>Memuat galeri...</p>
      </div>
    </div>

  </div>

</section>
<div class="lightbox" id="lightbox">

    <span class="lightbox-close">

        ✕

    </span>

    <img
        class="lightbox-image"
        src=""
        alt=""
    >

    <div class="lightbox-caption">

        <h3></h3>

        <p></p>

    </div>

</div>
`;
}