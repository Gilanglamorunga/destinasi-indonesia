import { AuthStore } from '../utils/auth.js';

export function Navbar() {
  const isAdmin = AuthStore.isAdmin();

  return `
    <header class="navbar" id="navbar">
      <div class="navbar-container">
        <a class="logo" href="#hero" aria-label="Indonesia Explorer Home">
          <span class="logo-text">Indonesia Explorer</span>
        </a>

        <nav class="nav-menu" id="nav-menu" aria-label="Navigasi utama">
          <a href="#hero">Beranda</a>
          <a href="#destination">Destinasi</a>
          <a href="#gallery">Galeri Foto</a>
          <a href="#map">Peta Interaktif</a>
          <a href="#provinces">Provinsi</a>
          <a href="#biodiversity">Satwa Endemik</a>
          <a href="#culture">Budaya</a>
          <a href="#culinary">Kuliner</a>
          <a href="#timeline">Sejarah</a>
          
          <div class="mobile-nav-action">
            <button class="nav-admin-btn" id="open-admin-trigger-mobile">
              <span>${isAdmin ? '📊 Admin Dashboard' : '🔑 Admin Login'}</span>
            </button>
          </div>
        </nav>

        <div class="nav-actions">
          <button class="nav-admin-btn" id="open-admin-trigger">
            <span>${isAdmin ? '📊 Admin Dashboard' : '🔑 Admin Login'}</span>
          </button>

          <button class="nav-toggle" id="nav-toggle" aria-label="Buka menu navigasi" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}

