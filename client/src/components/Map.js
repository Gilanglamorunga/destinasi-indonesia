import { islands } from "../data/islands.js";
import indonesiaSvgRaw from "../assets/svg/indonesia.svg?raw";

const provinceToRegion = {
  // Sumatera
  "ID-AC": "sumatra", "ID-SU": "sumatra", "ID-SB": "sumatra", "ID-RI": "sumatra",
  "ID-KR": "sumatra", "ID-JA": "sumatra", "ID-BE": "sumatra", "ID-SS": "sumatra",
  "ID-BB": "sumatra", "ID-LA": "sumatra",

  // Jawa
  "ID-BT": "jawa", "ID-JK": "jawa", "ID-JB": "jawa", "ID-JT": "jawa",
  "ID-YO": "jawa", "ID-JI": "jawa",

  // Kalimantan
  "ID-KB": "kalimantan", "ID-KT": "kalimantan", "ID-KS": "kalimantan",
  "ID-KI": "kalimantan", "ID-KU": "kalimantan",

  // Sulawesi
  "ID-SA": "sulawesi", "ID-GO": "sulawesi", "ID-ST": "sulawesi",
  "ID-SR": "sulawesi", "ID-SN": "sulawesi", "ID-SG": "sulawesi",

  // Bali & Nusa Tenggara
  "ID-BA": "bali", "ID-NB": "bali", "ID-NT": "bali",

  // Maluku
  "ID-MA": "maluku", "ID-MU": "maluku",

  // Papua
  "ID-PA": "papua", "ID-PB": "papua", "ID-PE": "papua", "ID-PP": "papua",
  "ID-PS": "papua", "ID-PT": "papua"
};

function getEnhancedIndonesiaSvg() {
  let svg = indonesiaSvgRaw;

  // Make SVG responsive
  svg = svg.replace(/width="[^"]*"/, 'width="100%"');
  svg = svg.replace(/height="[^"]*"/, 'height="auto"');
  svg = svg.replace('<svg', '<svg class="indonesia-real-svg" id="indonesia-real-svg" viewBox="0 0 800 320"');

  // Inject data-region attribute and province-path class into each <path> based on id
  Object.entries(provinceToRegion).forEach(([provId, regionId]) => {
    const regex = new RegExp(`id="${provId}"`, 'g');
    svg = svg.replace(regex, `id="${provId}" data-region="${regionId}" class="province-path region-${regionId}"`);
  });

  return svg;
}

export function MapSection() {
  const initialIsland = islands[0]; // Sumatera by default

  return `
    <section class="map-section" id="map">
      <div class="container">
        
        <!-- Header -->
        <div class="section-header text-center" data-aos="fade-up">
          <span class="section-tag">
            🗺️ Peta Interaktif Nusantara
          </span>
          <h2>
            Jelajahi 7 Wilayah Utama Indonesia
          </h2>
          <p>
            Klik wilayah pada peta asli Indonesia di bawah ini untuk melihat detail lanskap, statistik, dan keajaiban wisatanya.
          </p>
        </div>

        <!-- Island Selector Tabs (Active Card) -->
        <div class="island-tabs" id="island-tabs" data-aos="fade-up" data-aos-delay="100">
          ${islands
            .map(
              (island, index) => `
            <button 
              class="island-tab-btn ${index === 0 ? "active" : ""}" 
              data-id="${island.id}"
            >
              <span class="tab-dot"></span>
              ${island.name.replace("Pulau ", "")}
            </button>
          `
            )
            .join("")}
        </div>

        <!-- Interactive Map Layout (Map Graphic + Region Card Display) -->
        <div class="map-content-grid" data-aos="fade-up" data-aos-delay="200">
          
          <!-- Real SVG Map Indonesia Graphic -->
          <div class="map-graphic-card">
            <div class="map-graphic-header">
              <span class="map-pulse">🔴 Live Map Selector — Peta Indonesia</span>
              <p id="map-hover-tooltip">Arahkan kursor atau klik wilayah pulau</p>
            </div>
            
            <div class="map-hotspots-wrapper">
              <div class="map-bg-svg-container" id="map-svg-holder">
                ${getEnhancedIndonesiaSvg()}
              </div>

              <!-- Floating Map Tooltip -->
              <div class="map-tooltip hidden" id="map-tooltip"></div>

              <!-- Quick region chips -->
              <div class="map-chips-container">
                ${islands
                  .map(
                    (isl, idx) => `
                  <button class="chip-btn ${idx === 0 ? "active" : ""}" data-id="${isl.id}">
                    📍 ${isl.name}
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <!-- Dynamic Active Island Detail Display -->
          <div class="region-detail-card" id="region-detail-card">
            
            <div class="region-hero">
              <img 
                src="${initialIsland.image}" 
                alt="${initialIsland.name}" 
                id="region-img" 
                class="region-img"
              />
              <div class="region-hero-overlay"></div>
              <div class="region-badge-top">
                <span class="region-rating" id="region-rating">⭐ ${initialIsland.rating} / 5.0</span>
              </div>
              <div class="region-hero-title">
                <h3 id="region-name">${initialIsland.name}</h3>
                <p id="region-tagline">${initialIsland.tagline}</p>
              </div>
            </div>

            <div class="region-body">
              
              <!-- Key Stats Row -->
              <div class="region-stats-row">
                <div class="rstat">
                  <label>Luas Wilayah</label>
                  <strong id="region-area">${initialIsland.area}</strong>
                </div>
                <div class="rstat">
                  <label>Jumlah Provinsi</label>
                  <strong id="region-provinces">${initialIsland.provinces} Provinsi</strong>
                </div>
                <div class="rstat">
                  <label>Estimasi Penduduk</label>
                  <strong id="region-population">${initialIsland.population}</strong>
                </div>
              </div>

              <!-- Description -->
              <p class="region-description" id="region-description">
                ${initialIsland.description}
              </p>

              <!-- Highlights -->
              <div class="region-highlights">
                <h4>✨ Daya Tarik Utama</h4>
                <ul class="highlights-list" id="region-highlights-list">
                  ${initialIsland.highlights
                    .map((h) => `<li><span>✓</span> ${h}</li>`)
                    .join("")}
                </ul>
              </div>

              <!-- Destinasi Populer List -->
              <div class="region-destinations">
                <h4>🌴 Destinasi Populer di Wilayah Ini</h4>
                <div class="mini-destinations-grid" id="region-destinations-grid">
                  ${initialIsland.destinations
                    .map(
                      (d) => `
                    <div class="mini-dest-card">
                      <span class="mini-cat">${d.category}</span>
                      <strong>${d.name}</strong>
                      <small>📍 ${d.location}</small>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  `;
}
