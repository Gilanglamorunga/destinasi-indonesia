import AOS from "aos";
import "./css/main.css";
import "./css/admin.css";

// Components
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Destination } from "./components/Destination";
import { DestinationModal } from "./components/DestinationModal";
import { MapSection } from "./components/Map";
import { ProvinceExplorer } from "./components/ProvinceExplorer";
import { Biodiversity } from "./components/Biodiversity";
import { Culture } from "./components/Culture";
import { Culinary } from "./components/Culinary";
import { Gallery } from "./components/Gallery";
import { Timeline } from "./components/Timeline";
import { Footer } from "./components/Footer";
import { AdminLoginModal, initAdminLoginModal } from "./components/AdminLoginModal";

// Admin Dashboard & Auth Utilities
import { AdminDashboardPage, initAdminDashboardController } from "./pages/AdminDashboard";
import { AuthStore } from "./utils/auth";

// Scripts & Controllers
import { initLenis } from "./js/lenis";
import { initNavbar } from "./js/navbar";
import { initHero } from "./js/hero";

import { initDestination } from "./js/destination";
import { initModal } from "./js/modal";
import { initMap } from "./js/map";
import { initProvinceExplorer } from "./js/province";
import { initBiodiversity } from "./js/biodiversity";
import { initCulture } from "./js/culture";

import { initCulinary } from "./js/culinary";
import { initGallery } from "./js/gallery";
import { initTimeline } from "./js/timeline";
import { initLoadingScreen } from "./js/loadingScreen";

const app = document.querySelector("#app");

app.innerHTML = `
    ${LoadingScreen()}
    ${Navbar()}
    ${Hero()}
    ${Destination()}
    ${DestinationModal()}
    ${Gallery()}
    ${MapSection()}
    ${ProvinceExplorer()}
    ${Biodiversity()}
    ${Culture()}
    ${Culinary()}
    ${Timeline()}
    ${Footer()}
    ${AdminLoginModal()}
`;

// Helper to open Admin Dashboard view
function openDashboardView() {
  let dashboardElem = document.querySelector('#admin-dashboard-root');
  if (!dashboardElem) {
    if (typeof window.lenisInstance?.stop === 'function') {
      window.lenisInstance.stop();
    }
    document.body.style.overflow = 'hidden';

    const div = document.createElement('div');
    div.id = 'admin-dashboard-wrapper';
    div.setAttribute('data-lenis-prevent', '');
    div.innerHTML = AdminDashboardPage({});
    document.body.appendChild(div);
    initAdminDashboardController(() => {
      // Refresh Navbar button state on close/logout
      div.remove();
      document.body.style.overflow = '';
      if (typeof window.lenisInstance?.start === 'function') {
        window.lenisInstance.start();
      }
      updateNavbarAdminBtn();
    });
  }
}

function updateNavbarAdminBtn() {
  const isAdmin = AuthStore.isAdmin();
  const label = isAdmin ? '📊 Admin Dashboard' : '🔑 Admin Login';
  const adminBtns = document.querySelectorAll('#open-admin-trigger, #open-admin-trigger-mobile');
  adminBtns.forEach(btn => {
    btn.innerHTML = `<span>${label}</span>`;
  });
}

function handleAdminTriggerClick() {
  if (AuthStore.isAdmin()) {
    openDashboardView();
  } else {
    const modal = document.querySelector('#admin-login-modal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }
}

// Initialize Admin Triggers (Desktop & Mobile)
const adminTriggers = document.querySelectorAll('#open-admin-trigger, #open-admin-trigger-mobile');
adminTriggers.forEach(trigger => {
  trigger.addEventListener('click', handleAdminTriggerClick);
});

// Initialize Admin Login Modal handler
initAdminLoginModal((user) => {
  updateNavbarAdminBtn();
  if (user && user.role === 'admin') {
    openDashboardView();
  }
});

// Initialize Features
initLoadingScreen();
const lenis = initLenis();
window.lenisInstance = lenis;
initNavbar();
initHero(lenis);
initDestination();
initModal();
initGallery();
initMap();
initProvinceExplorer();
initBiodiversity();
initCulture();

initCulinary();
initTimeline();

// Initialize Animate On Scroll
AOS.init({
  duration: 800,
  once: true,
  offset: 40,
  easing: "ease-out-cubic"
});
