import { TimelineService } from "../services/api.js";
import { resolveImageUrlOrDefault } from "../utils/image.js";
import { renderEmptyState } from "../utils/fallback.js";
import { timeline as staticTimeline } from "../data/timeline.js";

let currentTimeline = [];

function mapApiTimeline(t) {
  return {
    year: t.year || "",
    title: t.title || "",
    description: t.description || "",
    image: resolveImageUrlOrDefault(t.image_url)
  };
}

function renderTimeline(data) {
  const sidebar = document.getElementById("timeline-sidebar");
  const image = document.getElementById("timeline-image");
  const date = document.getElementById("timeline-date");
  const title = document.getElementById("timeline-title");
  const description = document.getElementById("timeline-description");

  if (!sidebar) return;

  if (!data || data.length === 0) {
    renderEmptyState(sidebar, "Timeline belum tersedia.");
    return;
  }

  currentTimeline = data;

  sidebar.innerHTML = data
    .map(
      (item, index) => `
    <div
      class="timeline-item ${index === 0 ? "active" : ""}"
      data-index="${index}"
    >
      <div class="timeline-circle"></div>
      <div class="timeline-text">
        <span class="timeline-year">${item.year}</span>
        <h4>${item.title}</h4>
      </div>
    </div>
  `
    )
    .join("");

  // Set initial content
  if (image && data[0].image) image.src = data[0].image;
  if (image) image.alt = data[0].title;
  if (date) date.textContent = data[0].year;
  if (title) title.textContent = data[0].title;
  if (description) description.textContent = data[0].description;

  // Bind click events
  const items = sidebar.querySelectorAll(".timeline-item");
  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const index = Number(item.dataset.index);
      const dataItem = currentTimeline[index];
      if (!dataItem) return;

      const fadeTargets = [image, date, title, description];
      fadeTargets.forEach((el) => {
        if (el) el.style.opacity = "0";
      });

      setTimeout(() => {
        if (image && dataItem.image) image.src = dataItem.image;
        if (image) image.alt = dataItem.title;
        if (date) date.textContent = dataItem.year;
        if (title) title.textContent = dataItem.title;
        if (description) description.textContent = dataItem.description;

        fadeTargets.forEach((el) => {
          if (el) el.style.opacity = "1";
        });
      }, 250);
    });
  });
}

export function initTimeline() {
  (async () => {
    let data = [];
    try {
      const res = await TimelineService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiTimeline);
      }
    } catch (err) {
      console.warn("[timeline] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticTimeline;
    }

    renderTimeline(data);
  })();
}
