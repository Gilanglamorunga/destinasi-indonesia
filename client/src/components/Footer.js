export function Footer() {
  return `
    <footer class="footer-premium" id="contact">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col footer-about">
            <div class="footer-logo">INDONESIA<span>EXPLORER</span></div>
            <p class="footer-desc">
              Platform eksplorasi pariwisata, kebudayaan, dan keanekaragaman hayati Indonesia kelas dunia. Dirancang untuk memperkenalkan keindahan Nusantara ke mata internasional.
            </p>
            <div class="footer-socials">
              <a href="#" class="social-icon">🌐</a>
              <a href="#" class="social-icon">📷</a>
              <a href="#" class="social-icon">🎥</a>
              <a href="#" class="social-icon">💬</a>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Navigasi Cepat</h4>
            <ul class="footer-links">
              <li><a href="#hero">Beranda</a></li>
              <li><a href="#destination">Destinasi Populer</a></li>
              <li><a href="#map">Peta Interaktif</a></li>
              <li><a href="#provinces">38 Provinsi</a></li>
              <li><a href="#biodiversity">Biodiversitas Satwa</a></li>
              <li><a href="#culture-explorer">Budaya Nusantara</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-heading">Eksplorasi</h4>
            <ul class="footer-links">
              <li><a href="#culinary">Kuliner Khas</a></li>
              <li><a href="#festivals">Kalender Festival</a></li>
              <li><a href="#stats3d">Statistik Indonesia</a></li>
              <li><a href="#quiz">Kuis Nusantara</a></li>
              <li><a href="#timeline">Sejarah Nusantara</a></li>
              <li><a href="#gallery">Galeri Foto</a></li>
            </ul>
          </div>


          <div class="footer-col">
            <h4 class="footer-heading">Berlangganan Buletin</h4>
            <p style="font-size: 0.88rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
              Dapatkan rekomendasi destinasi rahasia & promo wisata Nusantara langsung di emailmu.
            </p>
            <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Terima kasih telah berlangganan!');">
              <input type="email" placeholder="Masukkan alamat email..." required>
              <button type="submit">Kirim</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2026 Indonesia Explorer. All rights reserved. Crafted for Awwwards Standard.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
