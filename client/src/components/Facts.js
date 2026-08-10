import { indonesiaFacts } from "../data/facts.js";

export function Facts() {
  return `
    <section class="facts-section" id="facts">
      <div class="container">
        
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-tag">
            🇮🇩 Tahukah Kamu?
          </span>
          <h2>
            Fakta Menakjubkan Nusantara
          </h2>
          <p>
            Indonesia bukan hanya tempat tinggal, tetapi sebuah mahakarya alam dan kebudayaan terbesar di Khatulistiwa.
          </p>
        </div>

        <!-- Facts Stats Grid -->
        <div class="facts-grid">
          ${indonesiaFacts.stats
            .map(
              (stat, index) => `
            <div 
              class="fact-card glass-card" 
              data-aos="fade-up" 
              data-aos-delay="${index * 80}"
            >
              <div class="fact-card-top">
                <span class="fact-icon">${stat.icon}</span>
                <span class="fact-badge">${stat.badge}</span>
              </div>
              <div class="fact-number" data-target="${stat.number}">${stat.number}</div>
              <h3 class="fact-label">${stat.label}</h3>
              <p class="fact-subtext">${stat.subtext}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <!-- Interactive Fun Facts Box -->
        <div class="fun-facts-wrapper" data-aos="zoom-in" data-aos-delay="200">
          <div class="fun-facts-header">
            <h3>✨ Keajaiban Khas Indonesia</h3>
            <p>Klik kartu untuk membaca fakta unik lebih lanjut!</p>
          </div>
          
          <div class="fun-facts-grid">
            ${indonesiaFacts.funFacts
              .map(
                (item) => `
              <div class="fun-fact-card">
                <span class="fun-fact-tag">${item.tag}</span>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

      </div>
    </section>
  `;
}
