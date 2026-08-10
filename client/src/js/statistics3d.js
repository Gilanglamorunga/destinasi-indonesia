import Chart from "chart.js/auto";

export function initStatistics3D() {
  const canvasTourism = document.getElementById("chart-tourism");
  const canvasIslands = document.getElementById("chart-islands");

  if (canvasTourism) {
    new Chart(canvasTourism, {
      type: "bar",
      data: {
        labels: ["2020", "2021", "2022", "2023", "2024", "2025 (Est)"],
        datasets: [{
          label: "Wisatawan Manca & Domestik (Juta)",
          data: [4.0, 5.2, 7.8, 11.7, 14.5, 18.2],
          backgroundColor: "rgba(20, 184, 166, 0.7)",
          borderColor: "#14b8a6",
          borderWidth: 2,
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "#ffffff" } }
        },
        scales: {
          x: { ticks: { color: "rgba(255,255,255,0.7)" }, grid: { color: "rgba(255,255,255,0.05)" } },
          y: { ticks: { color: "rgba(255,255,255,0.7)" }, grid: { color: "rgba(255,255,255,0.05)" } }
        }
      }
    });
  }

  if (canvasIslands) {
    new Chart(canvasIslands, {
      type: "doughnut",
      data: {
        labels: ["Papua", "Kalimantan", "Sumatera", "Sulawesi", "Jawa", "Nusa Tenggara & Bali", "Maluku"],
        datasets: [{
          data: [22, 28, 25, 10, 7, 5, 3],
          backgroundColor: [
            "#14b8a6",
            "#0ea5e9",
            "#29b6f6",
            "#66bb6a",
            "#ab47bc",
            "#ff7043",
            "#26a69a"
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "right", labels: { color: "#ffffff", font: { size: 11 } } }
        }
      }
    });
  }
}
