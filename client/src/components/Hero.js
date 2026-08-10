export function Hero() {
  return `
    <section class="hero" id="hero">
      <video
        class="hero-video"
        autoplay
        muted
        loop
        playsinline>
        <source src="/videos/hero.mp4" type="video/mp4">
      </video>

      <div class="hero-overlay"></div>

      <div class="container hero-content">
        <span class="hero-subtitle">
          🌏 Wonderful Indonesia
        </span>

        <h1>
          Explorer <br> Indonesia
        </h1>

        <p>
          Jelajahi destinasi wisata, budaya, kuliner,
          dan keindahan alam Indonesia.
        </p>

        <div class="hero-buttons">
          <button class="btn-primary" data-scroll-target="#destination">
            Mulai Menjelajah
          </button>

          <a class="btn-secondary" href="#destination">
            Lihat Destinasi
          </a>
        </div>
      </div>

      <button class="scroll-indicator" aria-label="Scroll ke section berikutnya">
        <span></span>
      </button>
    </section>
  `;
}