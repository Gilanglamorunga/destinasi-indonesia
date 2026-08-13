import { AuthStore } from '../utils/auth.js';

export function AdminSidebar(activeTab = 'dashboard') {
  const user = AuthStore.getUser() || { name: 'Admin', role: 'admin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'destination', label: 'Kelola Destinasi', icon: '🏝️' },
    { id: 'culture', label: 'Kelola Budaya', icon: '🎭' },
    { id: 'biodiversity', label: 'Kelola Biodiversity', icon: '🌿' },
    { id: 'gallery', label: 'Kelola Gallery', icon: '🖼️' },
    // { id: 'festival', label: 'Kelola Festival', icon: '🎉' },
    { id: 'timeline', label: 'Kelola Timeline', icon: '📜' },
    { id: 'province', label: 'Kelola Province', icon: '🗺️' },
    { id: 'culinary', label: 'Kelola Culinary', icon: '🍲' },
    { id: 'users', label: 'Kelola User', icon: '👥' }
  ];

  return `
    <aside class="admin-sidebar">
      <div class="admin-sidebar-header">
        <span class="admin-sidebar-logo">Explorer Admin</span>
      </div>

      <ul class="admin-nav-list" data-lenis-prevent>
        ${menuItems.map(item => `
          <li class="admin-nav-item ${activeTab === item.id ? 'active' : ''}" data-tab="${item.id}">
            <span class="admin-nav-icon">${item.icon}</span>
            <span>${item.label}</span>
          </li>
        `).join('')}
      </ul>

      <div class="admin-user-profile">
        <div class="admin-user-info">
          <img src="${user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}" alt="${user.name}" class="admin-avatar" />
          <div class="admin-user-details">
            <h4>${user.name}</h4>
            <p>${user.role}</p>
          </div>
        </div>
        <button class="btn-logout" id="btn-admin-logout" title="Logout">Logout</button>
      </div>
    </aside>
  `;
}
