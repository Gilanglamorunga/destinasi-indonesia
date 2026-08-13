import { islands } from "../data/islands.js";

export function initMap() {
  const tabBtns = document.querySelectorAll(".island-tab-btn");
  const chipBtns = document.querySelectorAll(".chip-btn");
  const provincePaths = document.querySelectorAll(".province-path");
  const mapHoverTooltipText = document.getElementById("map-hover-tooltip");

  // DOM elements to update
  const regionImg = document.getElementById("region-img");
  const regionName = document.getElementById("region-name");
  const regionTagline = document.getElementById("region-tagline");
  const regionRating = document.getElementById("region-rating");
  const regionArea = document.getElementById("region-area");
  const regionProvinces = document.getElementById("region-provinces");
  const regionPopulation = document.getElementById("region-population");
  const regionDescription = document.getElementById("region-description");
  const regionHighlightsList = document.getElementById("region-highlights-list");
  const regionDestinationsGrid = document.getElementById("region-destinations-grid");
  const regionDetailCard = document.getElementById("region-detail-card");

  function selectIsland(islandId) {
    const island = islands.find((item) => item.id === islandId);
    if (!island) return;

    // Active state updates for Tabs
    tabBtns.forEach((btn) => {
      if (btn.getAttribute("data-id") === islandId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Active state updates for Chips
    chipBtns.forEach((chip) => {
      if (chip.getAttribute("data-id") === islandId) {
        chip.classList.add("active");
      } else {
        chip.classList.remove("active");
      }
    });

    // Active state updates for Real SVG Province Paths
    provincePaths.forEach((path) => {
      if (path.getAttribute("data-region") === islandId) {
        path.classList.add("active");
      } else {
        path.classList.remove("active");
      }
    });

    // Update Header Tooltip Text
    if (mapHoverTooltipText) {
      mapHoverTooltipText.innerHTML = ` <strong style="color: #14b8a6">${island.name}</strong>`;
    }

    // Smooth transition effect on Region Card
    if (regionDetailCard) {
      regionDetailCard.style.opacity = "0.4";
      regionDetailCard.style.transform = "translateY(8px)";
    }

    setTimeout(() => {
      if (regionImg) regionImg.src = island.image;
      if (regionName) regionName.innerText = island.name;
      if (regionTagline) regionTagline.innerText = island.tagline;
      if (regionRating) regionRating.innerText = `⭐ ${island.rating} / 5.0`;
      if (regionArea) regionArea.innerText = island.area;
      if (regionProvinces) regionProvinces.innerText = `${island.provinces} Provinsi`;
      if (regionPopulation) regionPopulation.innerText = island.population;
      if (regionDescription) regionDescription.innerText = island.description;

      if (regionHighlightsList) {
        regionHighlightsList.innerHTML = island.highlights
          .map((h) => `<li><span>●</span> ${h}</li>`)
          .join("");
      }

      if (regionDestinationsGrid) {
        regionDestinationsGrid.innerHTML = island.destinations
          .map(
            (d) => `
            <div class="mini-dest-card">
              <span class="mini-cat">${d.category}</span>
              <strong>${d.name}</strong>
              <small>${d.location}</small>
            </div>
          `
          )
          .join("");
      }

      if (regionDetailCard) {
        regionDetailCard.style.opacity = "1";
        regionDetailCard.style.transform = "translateY(0)";
      }
    }, 200);
  }

  // Event Listeners for Tabs
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      selectIsland(id);
    });
  });

  // Event Listeners for Chips
  // chipBtns.forEach((chip) => {
  //   chip.addEventListener("click", () => {
  //     const id = chip.getAttribute("data-id");
  //     selectIsland(id);
  //   });
  // });

  // Event Listeners for Real SVG Province Paths
  provincePaths.forEach((path) => {
    const provTitle = path.getAttribute("title") || "Provinsi";
    const regionId = path.getAttribute("data-region");

    path.addEventListener("click", () => {
      if (regionId) selectIsland(regionId);
    });

    // path.addEventListener("mouseenter", () => {
    //   if (mapHoverTooltipText && regionId) {
    //     const island = islands.find((i) => i.id === regionId);
    //     mapHoverTooltipText.innerHTML = `📍 <strong>${provTitle}</strong> (${island ? island.name : ""})`;
    //   }
    // });
  });

  // Initialize default active island (Sumatera)
  selectIsland("sumatra");
}
