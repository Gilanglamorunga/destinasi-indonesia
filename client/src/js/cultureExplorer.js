import { culturalItems } from "../data/culturalItems";

export function initCultureExplorer() {
  const container = document.getElementById("culture-grid-container");
  const tabBtns = document.querySelectorAll(".culture-tab-btn");

  function renderCategory(catId) {
    if (!container) return;
    const items = culturalItems[catId] || [];

    container.innerHTML = items.map(item => `
      <div class="culture-item-card">
        <div class="culture-item-img">
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="culture-item-info">
          <h3 class="culture-item-title">${item.title}</h3>
          <div class="culture-item-origin">📍 ${item.origin}</div>
          <p class="culture-item-desc">${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  renderCategory("rumah");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.category;
      renderCategory(cat);
    });
  });
}
