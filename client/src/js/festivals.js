import { FestivalService } from "../services/api.js";
import { renderEmptyState } from "../utils/fallback.js";
import { festivalData as staticFestivals } from "../data/festivals.js";

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

function getMonthName(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return "";
  return MONTHS[d.getMonth()];
}

function mapApiFestival(f) {
  return {
    month: f.month || getMonthName(f.date) || "Juli",
    title: f.name || "Festival",
    location: f.location || "Indonesia",
    desc: f.description || ""
  };
}

function renderFestivals(data) {
  const container = document.getElementById("festival-timeline");
  if (!container) return;

  if (!data || data.length === 0) {
    renderEmptyState(container, "Festival belum tersedia.");
    return;
  }

  container.innerHTML = data
    .map(
      (fest, idx) => `
    <div class="fest-item ${idx % 2 === 0 ? "left" : "right"}">
      <div class="fest-content">
        <span class="fest-month">${fest.month}</span>
        <h3 class="fest-title">${fest.title}</h3>
        <div class="fest-location">${fest.location}</div>
        <p class="fest-desc">${fest.desc}</p>
      </div>
  `
    )
    .join("");

  // Re-bind IntersectionObserver for reveal animation
  const festItems = container.querySelectorAll(".fest-item");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  festItems.forEach((item) => observer.observe(item));
}

export function initFestivals() {
  (async () => {
    let data = [];
    try {
      const res = await FestivalService.getAll();
      if (Array.isArray(res?.data) && res.data.length > 0) {
        data = res.data.map(mapApiFestival);
      }
    } catch (err) {
      console.warn("[festivals] API gagal, menggunakan data statis:", err.message);
    }

    // Fallback ke data statis
    if (data.length === 0) {
      data = staticFestivals;
    }

    renderFestivals(data);
  })();
}
