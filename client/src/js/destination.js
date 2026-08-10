import { DestinationService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { destinations as staticDestinations } from "../data/destination.js";

function safeParseJson(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  try {
    const parsed = typeof val === 'string' ? JSON.parse(val) : val;
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// Map data API ke format render (menyamakan dengan data statis)
function mapApiDestination(d) {
  return {
    id: d.id,
    title: d.name,
    location: d.province_name || d.island || 'Indonesia',
    rating: d.rating_avg || 4.9,
    category: d.category || 'Wisata',
    image: resolveImageUrlOrDefault(d.image_url),
    description: d.description || '',
    overview: d.overview || d.description || '',
    bestTime: d.best_time || d.operating_hours || 'Sepanjang Tahun',
    budget: d.budget || (d.ticket_price ? `Rp ${Number(d.ticket_price).toLocaleString('id-ID')}` : 'Rp 2.000.000 - Rp 10.000.000'),
    activities: safeParseJson(d.activities),
    culinary: safeParseJson(d.culinary),
    transport: d.transport || '',
    highlights: safeParseJson(d.highlights)
  };
}

let currentDestinations = [];

export function renderDestinationCards(destinations) {
  const grid = document.getElementById("destination-grid");
  if (!grid) return;

  if (!destinations || destinations.length === 0) {
    renderEmptyState(grid, 'Destinasi belum tersedia.');
    return;
  }

  currentDestinations = destinations;

  grid.innerHTML = destinations
    .map(
      (item) => `
    <article 
      class="destination-card" 
      data-id="${item.id}"
      data-category="${item.category}"
      data-title="${(item.title || '').toLowerCase()}"
      data-location="${(item.location || '').toLowerCase()}"
    >
      <div class="card-image">
        <img
          src="${item.image}"
          alt="${item.title}"
          loading="lazy"
        />
        <span class="category">
          ${item.category}
        </span>
        <span class="rating-badge">
          ⭐ ${item.rating}
        </span>
      </div>

      <div class="card-content">
        <div class="card-top">
          <span class="location">
            📍 ${item.location}
          </span>
        </div>

        <h3>
          ${item.title}
        </h3>

        <p class="description">
          ${item.description}
        </p>

        <div class="card-footer">
          <span class="best-time-mini">🗓️ ${item.bestTime || 'Sepanjang Tahun'}</span>
          <button class="explore-btn" data-id="${item.id}">
            Explore →
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

async function loadDestinations() {
  const grid = document.getElementById("destination-grid");
  if (!grid) return;

  let data = [];
  try {
    const res = await DestinationService.getAll();
    if (Array.isArray(res?.data) && res.data.length > 0) {
      data = res.data.map(mapApiDestination);
    }
  } catch (err) {
    console.warn('[destination] API gagal, menggunakan data statis:', err.message);
  }

  // Fallback ke data statis jika API kosong/gagal
  if (data.length === 0) {
    data = staticDestinations;
  }

  renderDestinationCards(data);

  const resultsCountText = document.getElementById("results-count-text");
  if (resultsCountText) {
    resultsCountText.innerHTML = data.length > 0
      ? `Menampilkan <strong>${data.length}</strong> destinasi populer`
      : '<strong>0</strong> destinasi';
  }
}
export function initDestination() {
  const searchInput = document.getElementById("destination-search-input");
  const clearBtn = document.getElementById("search-clear-btn");
  const filterPills = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".destination-card");
  const emptyState = document.getElementById("destination-empty-state");
  const resultsCountText = document.getElementById("results-count-text");
  const resetBtn = document.getElementById("reset-filter-btn");

  let activeCategory = "Semua";
  let searchQuery = "";

  // Filter function
  function applyFilters() {
    const allCards = document.querySelectorAll(".destination-card");
    let visibleCount = 0;

    allCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category") || "";
      const cardTitle = (card.getAttribute("data-title") || "").toLowerCase();
      const cardLocation = (card.getAttribute("data-location") || "").toLowerCase();

      const matchesCategory =
        activeCategory === "Semua" || cardCategory === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        cardTitle.includes(searchQuery) ||
        cardLocation.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden");
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.classList.add("hidden");
        card.style.display = "none";
      }
    });

    // Update count text
    if (resultsCountText) {
      resultsCountText.innerHTML = `Menampilkan <strong>${visibleCount}</strong> dari ${allCards.length} destinasi`;
    }

    // Toggle Empty State
    if (emptyState) {
      if (visibleCount === 0) {
        emptyState.classList.remove("hidden");
      } else {
        emptyState.classList.add("hidden");
      }
    }
  }

  // Search Input listener
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      if (searchQuery.length > 0) {
        clearBtn?.classList.remove("hidden");
      } else {
        clearBtn?.classList.add("hidden");
      }
      applyFilters();
    });
  }

  // Clear search button
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchQuery = "";
        clearBtn.classList.add("hidden");
        applyFilters();
        searchInput.focus();
      }
    });
  }

  // Category Pills listener
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.getAttribute("data-category") || "Semua";
      applyFilters();
    });
  });

  // Reset filter button
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "Semua";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.classList.add("hidden");
      filterPills.forEach((p, idx) => {
        if (idx === 0) p.classList.add("active");
        else p.classList.remove("active");
      });
      applyFilters();
    });
  }

  // Muat data dari API (dengan fallback)
  loadDestinations();
}

export { currentDestinations };
