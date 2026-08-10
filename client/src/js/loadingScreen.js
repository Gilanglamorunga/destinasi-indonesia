export function initLoadingScreen() {
  const overlay = document.getElementById("loading-screen");
  const bar = document.getElementById("loading-bar-fill");
  const text = document.getElementById("loading-text");

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        if (overlay) overlay.classList.add("hidden");
      }, 300);
    }
    if (bar) bar.style.width = `${progress}%`;
    if (text) text.textContent = `Memuat Keindahan Nusantara... ${progress}%`;
  }, 100);
}
