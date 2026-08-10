import { destinations } from "../data/destination";

export function initSearchFilter() {
  const searchInput = document.getElementById("destination-search-input");
  const clearBtn = document.getElementById("clear-search-btn");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let currentCategory = "Semua";
  let searchQuery = "";

  function filterDestinations() {
    const cards = document.querySelectorAll(".destination-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector(".destination-title")?.textContent.toLowerCase() || "";
      const loc = card.querySelector(".destination-location")?.textContent.toLowerCase() || "";
      const cat = card.dataset.category || "";

      const matchesSearch = title.includes(searchQuery) || loc.includes(searchQuery);
      const matchesCategory = currentCategory === "Semua" || cat.toLowerCase() === currentCategory.toLowerCase();

      if (matchesSearch && matchesCategory) {
        card.style.display = "block";
        card.style.animation = "fadeInUp 0.4s ease forwards";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    const grid = document.querySelector(".destination-grid");
    let noResultsEl = document.getElementById("no-destinations-msg");

    if (visibleCount === 0) {
      if (!noResultsEl && grid) {
        noResultsEl = document.createElement("div");
        noResultsEl.id = "no-destinations-msg";
        noResultsEl.style.cssText = "grid-column: 1 / -1; text-align: center; padding: 3rem; color: rgba(255,255,255,0.6); font-size: 1.1rem;";
        noResultsEl.innerHTML = "🏝️ Tidak ada destinasi yang cocok dengan pencarian atau filter kamu.";
        grid.appendChild(noResultsEl);
      }
    } else if (noResultsEl) {
      noResultsEl.remove();
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      if (clearBtn) {
        clearBtn.style.display = searchQuery.length > 0 ? "flex" : "none";
      }
      filterDestinations();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchQuery = "";
      clearBtn.style.display = "none";
      filterDestinations();
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category || "Semua";
      filterDestinations();
    });
  });
}
