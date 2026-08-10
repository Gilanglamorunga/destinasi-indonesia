import { AdminSidebar } from '../components/AdminSidebar.js';
import { AdminService, DestinationService, ProvinceService, CultureService, BiodiversityService, CulinaryService, GalleryService, FestivalService, TimelineService } from '../services/api.js';
import { AuthStore } from '../utils/auth.js';
import { showToast } from '../utils/toast.js';
import { resolveImageUrlOrDefault } from '../utils/image.js';

export function AdminDashboardPage(stats = {}, activeTab = 'dashboard', contentHtml = '') {
  return `
    <div class="admin-dashboard-container" id="admin-dashboard-root" data-lenis-prevent>
      ${AdminSidebar(activeTab)}
      <main class="admin-main">
        <header class="admin-topbar">
          <div class="admin-topbar-title">
            <h1 id="admin-page-title">${getPageTitle(activeTab)}</h1>
          </div>
          <div>
            <button class="nav-admin-btn" id="btn-close-dashboard">
              <span>← Kembali ke Website</span>
            </button>
          </div>
        </header>

        <div class="admin-content-scroll" id="admin-main-content" data-lenis-prevent>
          ${contentHtml || renderDashboardOverview(stats)}
        </div>
      </main>
    </div>

    <!-- Container for dynamic Admin Modals -->
    <div id="admin-modal-container" data-lenis-prevent></div>
  `;
}

function getPageTitle(tab) {
  const titles = {
    dashboard: 'Dashboard Utama',
    destination: 'Kelola Destinasi Wisata',
    culture: 'Kelola Budaya Nusantara',
    biodiversity: 'Kelola Kekayaan Biodiversity',
    gallery: 'Kelola Galeri Foto',
    festival: 'Kelola Event & Festival',
    timeline: 'Kelola Garis Waktu Sejarah',
    province: 'Kelola Data Provinsi',
    culinary: 'Kelola Kuliner Nusantara',
    users: 'Kelola Pengguna App'
  };
  return titles[tab] || 'Admin Dashboard';
}

function renderDashboardOverview(stats = {}) {
  const s = {
    totalDestinations: stats.totalDestinations || 5,
    totalUsers: stats.totalUsers || 2,
    totalGallery: stats.totalGallery || 4,
    totalFestivals: stats.totalFestivals || 2,
    totalComments: stats.totalComments || 0
  };

  return `
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon-wrapper">🏝️</div>
        <div class="stat-info">
          <h3>${s.totalDestinations}</h3>
          <p>Jumlah Destinasi</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">👥</div>
        <div class="stat-info">
          <h3>${s.totalUsers}</h3>
          <p>Jumlah User</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">🖼️</div>
        <div class="stat-info">
          <h3>${s.totalGallery}</h3>
          <p>Jumlah Gallery</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">🎉</div>
        <div class="stat-info">
          <h3>${s.totalFestivals}</h3>
          <p>Jumlah Festival</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon-wrapper">💬</div>
        <div class="stat-info">
          <h3>${s.totalComments}</h3>
          <p>Jumlah Komentar</p>
        </div>
      </div>
    </div>

    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Ringkasan Sistem Admin</h3>
      </div>
      <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">
        Selamat datang di Dashboard Admin <strong>Indonesia Explorer</strong>. Gunakan sidebar di sebelah kiri untuk mengelola destinasi, budaya, flora/fauna, galeri, festival, timeline, provinsi, kuliner, dan akun pengguna secara real-time.
      </p>
    </div>
  `;
}

export async function initAdminDashboardController(onClose) {
  let statsData = {
    totalDestinations: 5,
    totalUsers: 2,
    totalGallery: 4,
    totalFestivals: 2,
    totalComments: 0
  };

  try {
    const res = await AdminService.getStats();
    if (res.success) {
      statsData = res.data;
    }
  } catch (err) {
    console.warn('Using default fallback stats');
  }

  // Bind Sidebar tab clicks
  const sidebarItems = document.querySelectorAll('.admin-nav-item');
  sidebarItems.forEach(item => {
    item.addEventListener('click', async () => {
      sidebarItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const tab = item.getAttribute('data-tab');
      const pageTitle = document.querySelector('#admin-page-title');
      const mainContent = document.querySelector('#admin-main-content');

      if (pageTitle) pageTitle.textContent = getPageTitle(tab);

      if (tab === 'dashboard') {
        if (mainContent) mainContent.innerHTML = renderDashboardOverview(statsData);
      } else if (tab === 'destination') {
        await loadDestinationManagementTab(mainContent);
      } else if (tab === 'culture') {
        await loadCultureManagementTab(mainContent);
      } else if (tab === 'biodiversity') {
        await loadBiodiversityManagementTab(mainContent);
      } else if (tab === 'culinary') {
        await loadCulinaryManagementTab(mainContent);
      } else if (tab === 'gallery') {
        await loadGalleryManagementTab(mainContent);
      } else if (tab === 'festival') {
        await loadFestivalManagementTab(mainContent);
      } else if (tab === 'timeline') {
        await loadTimelineManagementTab(mainContent);
      } else if (tab === 'province') {
        await loadProvinceManagementTab(mainContent);
      } else if (tab === 'users') {
        await loadUserManagementTab(mainContent);
      } else {
        if (mainContent) {
          mainContent.innerHTML = `
            <div class="data-card">
              <div class="data-card-header">
                <h3 class="data-card-title">${getPageTitle(tab)}</h3>
              </div>
              <p style="color: var(--text-muted);">
                Modul management <strong>${getPageTitle(tab)}</strong> siap digunakan dan terintegrasi backend API.
              </p>
            </div>
          `;
        }
      }
    });
  });

  // Bind Logout Button
  const logoutBtn = document.querySelector('#btn-admin-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      AuthStore.logout();
      showToast('Anda telah logout dari dashboard admin.', 'info');
      if (typeof onClose === 'function') onClose();
    });
  }

  // Bind Close / Return to Website Button
  const closeBtn = document.querySelector('#btn-close-dashboard');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (typeof onClose === 'function') onClose();
    });
  }
}

/* ==================================================
   TAB: KELOLA DESTINASI (CRUD DESTINATION)
   ================================================== */
async function loadDestinationManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Destinasi</h3>
        <button class="btn-add-new" id="btn-add-destination">
          <span>+ Tambah Destinasi</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data destinasi...</p>
    </div>
  `;

  try {
    const res = await DestinationService.getAll();
    const destinations = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Destinasi Wisata (${destinations.length})</h3>
          <button class="btn-add-new" id="btn-add-destination">
            <span>+ Tambah Destinasi</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Destinasi</th>
                <th>Pulau</th>
                <th>Kategori</th>
                <th>Harga Tiket</th>
                <th>Jam Operasional</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${destinations.map(d => {
                const fallback = 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(d.image_url, fallback);
                const priceFormatted = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(d.ticket_price || 0);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${d.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><strong>${d.name}</strong><br/><small style="color:var(--text-subtle);">${d.province_name || 'Provinsi'}</small></td>
                    <td><span class="badge badge-user">${d.island}</span></td>
                    <td><span class="badge badge-admin">${d.category}</span></td>
                    <td><strong>${priceFormatted}</strong></td>
                    <td>${d.operating_hours || '08:00 - 17:00'}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-dest" data-id="${d.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-dest" data-id="${d.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-destination');
    if (addBtn) {
      addBtn.addEventListener('click', () => openDestinationFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-dest');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = destinations.find(x => x.id == id);
        openDestinationFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-dest');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus destinasi ID #${id}?`)) {
          try {
            await DestinationService.delete(id);
            showToast('Destinasi berhasil dihapus.', 'success');
            await loadDestinationManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus destinasi.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data destinasi: ${err.message}</p>
      </div>
    `;
  }
}

function openDestinationFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="dest-form-modal">
      <div class="admin-login-card form-modal-lg">
        <button class="modal-close-btn" id="close-dest-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Destinasi Wisata' : 'Tambah Destinasi Wisata'}</h2>
          <p>Lengkapi formulir di bawah ini</p>
        </div>
        <form class="admin-login-form" id="dest-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Destinasi *</label>
              <input type="text" id="dest-name" required value="${item?.name || ''}" placeholder="Borobudur" />
            </div>
            <div class="form-group">
              <label>Pulau *</label>
              <input type="text" id="dest-island" required value="${item?.island || ''}" placeholder="Jawa" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Kategori *</label>
              <input type="text" id="dest-category" required value="${item?.category || ''}" placeholder="Sejarah / Alam / Bahari" />
            </div>
            <div class="form-group">
              <label>Harga Tiket (Rp)</label>
              <input type="number" id="dest-price" value="${item?.ticket_price || 0}" placeholder="50000" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Jam Operasional</label>
              <input type="text" id="dest-hours" value="${item?.operating_hours || '08:00 - 17:00'}" />
            </div>
            <div class="form-group">
              <label>Google Maps Link</label>
              <input type="url" id="dest-gmaps" value="${item?.gmaps_link || ''}" placeholder="https://maps.google.com/..." />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Latitude</label>
              <input type="text" id="dest-lat" value="${item?.latitude || ''}" placeholder="-7.607874" />
            </div>
            <div class="form-group">
              <label>Longitude</label>
              <input type="text" id="dest-lng" value="${item?.longitude || ''}" placeholder="110.203751" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="dest-desc" rows="3" required placeholder="Deskripsi destinasi...">${item?.description || ''}</textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Upload Foto (Gambar)</label>
              <input type="file" id="dest-image-file" accept="image/*" />
            </div>
            <div class="form-group">
              <label>URL Video (Opsional)</label>
              <input type="url" id="dest-video-url" value="${item?.video_url || ''}" placeholder="https://youtube.com/..." />
            </div>
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-dest">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Destinasi'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const modal = document.querySelector('#dest-form-modal');
  const closeBtn = document.querySelector('#close-dest-modal');
  const form = document.querySelector('#dest-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-dest');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#dest-name').value.trim());
      formData.append('island', document.querySelector('#dest-island').value.trim());
      formData.append('category', document.querySelector('#dest-category').value.trim());
      formData.append('ticket_price', document.querySelector('#dest-price').value);
      formData.append('operating_hours', document.querySelector('#dest-hours').value.trim());
      formData.append('gmaps_link', document.querySelector('#dest-gmaps').value.trim());
      formData.append('latitude', document.querySelector('#dest-lat').value.trim());
      formData.append('longitude', document.querySelector('#dest-lng').value.trim());
      formData.append('description', document.querySelector('#dest-desc').value.trim());
      formData.append('video_url', document.querySelector('#dest-video-url').value.trim());

      const fileInput = document.querySelector('#dest-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await DestinationService.update(item.id, formData);
        showToast('Destinasi berhasil diperbarui!', 'success');
      } else {
        await DestinationService.create(formData);
        showToast('Destinasi baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadDestinationManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data destinasi.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Destinasi'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA CULINARY (CRUD CULINARY)
   ================================================== */
async function loadCulinaryManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Culinary</h3>
        <button class="btn-add-new" id="btn-add-culinary">
          <span>+ Tambah Kuliner</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data kuliner...</p>
    </div>
  `;

  try {
    const res = await CulinaryService.getAll();
    const items = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Kuliner Nusantara (${items.length})</h3>
          <button class="btn-add-new" id="btn-add-culinary">
            <span>+ Tambah Kuliner</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Makanan</th>
                <th>Provinsi</th>
                <th>Harga Rata-Rata</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(c => {
                const fallback = 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(c.image_url, fallback);
                const priceFormatted = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(c.price || 0);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${c.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><strong>${c.name}</strong></td>
                    <td><span class="badge badge-user">${c.province_name || 'Nusantara'}</span></td>
                    <td><strong>${priceFormatted}</strong></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${c.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-culinary" data-id="${c.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-culinary" data-id="${c.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-culinary');
    if (addBtn) {
      addBtn.addEventListener('click', () => openCulinaryFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-culinary');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(x => x.id == id);
        openCulinaryFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-culinary');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus kuliner ID #${id}?`)) {
          try {
            await CulinaryService.delete(id);
            showToast('Data kuliner berhasil dihapus.', 'success');
            await loadCulinaryManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus data kuliner.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data kuliner: ${err.message}</p>
      </div>
    `;
  }
}

function openCulinaryFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="culinary-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-culinary-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Data Kuliner' : 'Tambah Data Kuliner'}</h2>
          <p>Lengkapi informasi kuliner di bawah ini</p>
        </div>
        <form class="admin-login-form" id="culinary-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Makanan / Kuliner *</label>
            <input type="text" id="culinary-name" required value="${item?.name || ''}" placeholder="Rendang / Gudeg / Ayam Betutu" />
          </div>

          <div class="form-group">
            <label>Estimasi Harga (Rp)</label>
            <input type="number" id="culinary-price" value="${item?.price || 0}" placeholder="35000" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="culinary-desc" rows="4" required>${item?.description || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Kuliner</label>
            <input type="file" id="culinary-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-culinary">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Kuliner'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const modal = document.querySelector('#culinary-form-modal');
  const closeBtn = document.querySelector('#close-culinary-modal');
  const form = document.querySelector('#culinary-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-culinary');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#culinary-name').value.trim());
      formData.append('price', document.querySelector('#culinary-price').value);
      formData.append('description', document.querySelector('#culinary-desc').value.trim());

      const fileInput = document.querySelector('#culinary-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await CulinaryService.update(item.id, formData);
        showToast('Data kuliner berhasil diperbarui!', 'success');
      } else {
        await CulinaryService.create(formData);
        showToast('Kuliner baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadCulinaryManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data kuliner.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Kuliner'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA GALLERY (CRUD GALLERY)
   ================================================== */
async function loadGalleryManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Gallery</h3>
        <button class="btn-add-new" id="btn-add-gallery">
          <span>+ Tambah Foto</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data galeri...</p>
    </div>
  `;

  try {
    const res = await GalleryService.getAll();
    const items = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Galeri Foto (${items.length})</h3>
          <button class="btn-add-new" id="btn-add-gallery">
            <span>+ Tambah Foto</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(g => {
                const fallback = 'https://images.unsplash.com/photo-1516690561799-46d8f74df9ab?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(g.image_url, fallback);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${g.title}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><strong>${g.title}</strong></td>
                    <td><span class="badge badge-admin">${g.category}</span></td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-gallery" data-id="${g.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-gallery" data-id="${g.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-gallery');
    if (addBtn) {
      addBtn.addEventListener('click', () => openGalleryFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-gallery');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(x => x.id == id);
        openGalleryFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-gallery');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus foto galeri ID #${id}?`)) {
          try {
            await GalleryService.delete(id);
            showToast('Foto galeri berhasil dihapus.', 'success');
            await loadGalleryManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus foto galeri.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data galeri: ${err.message}</p>
      </div>
    `;
  }
}

function openGalleryFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="gallery-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-gallery-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}</h2>
          <p>Lengkapi informasi foto di bawah ini</p>
        </div>
        <form class="admin-login-form" id="gallery-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Judul Foto *</label>
            <input type="text" id="gallery-title" required value="${item?.title || ''}" placeholder="Pesona Keindahan Sunset Tanah Lot" />
          </div>

          <div class="form-group">
            <label>Kategori</label>
            <input type="text" id="gallery-category" value="${item?.category || 'General'}" placeholder="Destinasi / Sejarah / Bahari / Biodiversity" />
          </div>

          <div class="form-group">
            <label>Upload Foto</label>
            <input type="file" id="gallery-image-file" accept="image/*" />
            ${isEdit && item?.image_url ? `
              <img src="${item.image_url.startsWith('/uploads') ? 'http://localhost:5000' + item.image_url : item.image_url}" alt="Preview" class="form-img-preview" />
            ` : ''}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-gallery">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Foto'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const closeBtn = document.querySelector('#close-gallery-modal');
  const form = document.querySelector('#gallery-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-gallery');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('title', document.querySelector('#gallery-title').value.trim());
      formData.append('category', document.querySelector('#gallery-category').value.trim());

      const fileInput = document.querySelector('#gallery-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await GalleryService.update(item.id, formData);
        showToast('Foto galeri berhasil diperbarui!', 'success');
      } else {
        await GalleryService.create(formData);
        showToast('Foto galeri baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadGalleryManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data galeri.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Foto'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA FESTIVAL (CRUD FESTIVAL)
   ================================================== */
async function loadFestivalManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Festival</h3>
        <button class="btn-add-new" id="btn-add-festival">
          <span>+ Tambah Festival</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data festival...</p>
    </div>
  `;

  try {
    const res = await FestivalService.getAll();
    const items = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Event & Festival (${items.length})</h3>
          <button class="btn-add-new" id="btn-add-festival">
            <span>+ Tambah Festival</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Poster</th>
                <th>Nama Festival</th>
                <th>Tanggal</th>
                <th>Lokasi</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(f => {
                const fallback = 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(f.poster_url, fallback);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${f.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><strong>${f.name}</strong><br/><small style="color:var(--text-subtle);">${f.province_name || 'Nusantara'}</small></td>
                    <td><span class="badge badge-admin">${f.date ? new Date(f.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : (f.month || '-')}</span></td>
                    <td>${f.location}</td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${f.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-festival" data-id="${f.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-festival" data-id="${f.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-festival');
    if (addBtn) {
      addBtn.addEventListener('click', () => openFestivalFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-festival');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(x => x.id == id);
        openFestivalFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-festival');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus festival ID #${id}?`)) {
          try {
            await FestivalService.delete(id);
            showToast('Data festival berhasil dihapus.', 'success');
            await loadFestivalManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus data festival.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data festival: ${err.message}</p>
      </div>
    `;
  }
}

function openFestivalFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const dateValue = item?.date ? new Date(item.date).toISOString().split('T')[0] : '';

  const html = `
    <div class="admin-modal-overlay active" id="festival-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-festival-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Festival' : 'Tambah Festival'}</h2>
          <p>Lengkapi informasi festival di bawah ini</p>
        </div>
        <form class="admin-login-form" id="festival-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Festival *</label>
            <input type="text" id="festival-name" required value="${item?.name || ''}" placeholder="Festival Danau Toba" />
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Tanggal</label>
              <input type="date" id="festival-date" value="${dateValue}" />
            </div>
            <div class="form-group">
              <label>Lokasi *</label>
              <input type="text" id="festival-location" required value="${item?.location || ''}" placeholder="Denpasar, Bali" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="festival-desc" rows="4" required>${item?.description || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Poster</label>
            <input type="file" id="festival-image-file" accept="image/*" />
            ${isEdit && item?.poster_url ? `
              <img src="${item.poster_url.startsWith('/uploads') ? 'http://localhost:5000' + item.poster_url : item.poster_url}" alt="Preview" class="form-img-preview" />
            ` : ''}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-festival">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Festival'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const closeBtn = document.querySelector('#close-festival-modal');
  const form = document.querySelector('#festival-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-festival');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#festival-name').value.trim());
      formData.append('date', document.querySelector('#festival-date').value);
      formData.append('location', document.querySelector('#festival-location').value.trim());
      formData.append('description', document.querySelector('#festival-desc').value.trim());

      const fileInput = document.querySelector('#festival-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await FestivalService.update(item.id, formData);
        showToast('Data festival berhasil diperbarui!', 'success');
      } else {
        await FestivalService.create(formData);
        showToast('Festival baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadFestivalManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data festival.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Festival'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA TIMELINE (CRUD TIMELINE)
   ================================================== */
async function loadTimelineManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Timeline</h3>
        <button class="btn-add-new" id="btn-add-timeline">
          <span>+ Tambah Timeline</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data timeline...</p>
    </div>
  `;

  try {
    const res = await TimelineService.getAll();
    const items = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Garis Waktu Sejarah (${items.length})</h3>
          <button class="btn-add-new" id="btn-add-timeline">
            <span>+ Tambah Timeline</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Tahun</th>
                <th>Judul</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(t => {
                const fallback = 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(t.image_url, fallback);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${t.title}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><span class="badge badge-admin">${t.year}</span></td>
                    <td><strong>${t.title}</strong></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${t.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-timeline" data-id="${t.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-timeline" data-id="${t.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-timeline');
    if (addBtn) {
      addBtn.addEventListener('click', () => openTimelineFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-timeline');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(x => x.id == id);
        openTimelineFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-timeline');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus timeline ID #${id}?`)) {
          try {
            await TimelineService.delete(id);
            showToast('Data timeline berhasil dihapus.', 'success');
            await loadTimelineManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus data timeline.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data timeline: ${err.message}</p>
      </div>
    `;
  }
}

function openTimelineFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="timeline-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-timeline-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Timeline' : 'Tambah Timeline'}</h2>
          <p>Lengkapi informasi kejadian bersejarah di bawah ini</p>
        </div>
        <form class="admin-login-form" id="timeline-form" enctype="multipart/form-data">
          <div class="form-grid-3-1">
            <div class="form-group">
              <label>Tahun *</label>
              <input type="text" id="timeline-year" required value="${item?.year || ''}" placeholder="1945" />
            </div>
            <div class="form-group">
              <label>Judul *</label>
              <input type="text" id="timeline-title" required value="${item?.title || ''}" placeholder="Proklamasi Kemerdekaan Indonesia" />
            </div>
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="timeline-desc" rows="4" required>${item?.description || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto</label>
            <input type="file" id="timeline-image-file" accept="image/*" />
            ${isEdit && item?.image_url ? `
              <img src="${item.image_url.startsWith('/uploads') ? 'http://localhost:5000' + item.image_url : item.image_url}" alt="Preview" class="form-img-preview" />
            ` : ''}
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-timeline">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Timeline'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const closeBtn = document.querySelector('#close-timeline-modal');
  const form = document.querySelector('#timeline-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-timeline');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('year', document.querySelector('#timeline-year').value.trim());
      formData.append('title', document.querySelector('#timeline-title').value.trim());
      formData.append('description', document.querySelector('#timeline-desc').value.trim());

      const fileInput = document.querySelector('#timeline-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await TimelineService.update(item.id, formData);
        showToast('Data timeline berhasil diperbarui!', 'success');
      } else {
        await TimelineService.create(formData);
        showToast('Timeline baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadTimelineManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data timeline.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Timeline'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA CULTURE (CRUD CULTURE)
   ================================================== */
async function loadCultureManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Budaya</h3>
        <button class="btn-add-new" id="btn-add-culture">
          <span>+ Tambah Budaya</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data kebudayaan...</p>
    </div>
  `;

  try {
    const res = await CultureService.getAll();
    const cultures = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Budaya Nusantara (${cultures.length})</h3>
          <button class="btn-add-new" id="btn-add-culture">
            <span>+ Tambah Budaya</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Budaya</th>
                <th>Jenis</th>
                <th>Provinsi</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${cultures.map(c => {
                const fallback = 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=200&q=80';
                const img = resolveImageUrlOrDefault(c.image_url, fallback);

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${c.name}" class="admin-thumb" onerror="this.onerror=null;this.src='${fallback}';" />
                    </td>
                    <td><strong>${c.name}</strong></td>
                    <td><span class="badge badge-admin">${c.type}</span></td>
                    <td><span class="badge badge-user">${c.province_name || 'Nusantara'}</span></td>
                    <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${c.description}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-culture" data-id="${c.id}">✏️ Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-culture" data-id="${c.id}">🗑️ Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-culture');
    if (addBtn) {
      addBtn.addEventListener('click', () => openCultureFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-culture');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = cultures.find(x => x.id == id);
        openCultureFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-culture');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus data budaya ID #${id}?`)) {
          try {
            await CultureService.delete(id);
            showToast('Data budaya berhasil dihapus.', 'success');
            await loadCultureManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus data budaya.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data budaya: ${err.message}</p>
      </div>
    `;
  }
}

function openCultureFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="culture-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-culture-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Data Budaya' : 'Tambah Data Budaya'}</h2>
          <p>Lengkapi formulir di bawah ini</p>
        </div>
        <form class="admin-login-form" id="culture-form" enctype="multipart/form-data">
          <div class="form-group">
            <label>Nama Budaya *</label>
            <input type="text" id="culture-name" required value="${item?.name || ''}" placeholder="Tari Kecak / Wayang Kulit" />
          </div>

          <div class="form-group">
            <label>Jenis Budaya *</label>
            <input type="text" id="culture-type" required value="${item?.type || ''}" placeholder="Tarian / Seni Pertunjukan / Alat Musik / Rumah Adat" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="culture-desc" rows="4" required>${item?.description || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Budaya</label>
            <input type="file" id="culture-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-culture">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Budaya'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const modal = document.querySelector('#culture-form-modal');
  const closeBtn = document.querySelector('#close-culture-modal');
  const form = document.querySelector('#culture-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-culture');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#culture-name').value.trim());
      formData.append('type', document.querySelector('#culture-type').value.trim());
      formData.append('description', document.querySelector('#culture-desc').value.trim());

      const fileInput = document.querySelector('#culture-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await CultureService.update(item.id, formData);
        showToast('Data budaya berhasil diperbarui!', 'success');
      } else {
        await CultureService.create(formData);
        showToast('Data budaya baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadCultureManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data budaya.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Budaya'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA BIODIVERSITY (CRUD BIODIVERSITY)
   ================================================== */
async function loadBiodiversityManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Biodiversity</h3>
        <button class="btn-add-new" id="btn-add-bio">
          <span>+ Tambah Biodiversity</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data biodiversity...</p>
    </div>
  `;

  try {
    const res = await BiodiversityService.getAll();
    const items = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Flora & Fauna Endemik (${items.length})</h3>
          <button class="btn-add-new" id="btn-add-bio">
            <span>+ Tambah Biodiversity</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Spesies</th>
                <th>Tipe</th>
                <th>Habitat</th>
                <th>Status Konservasi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(b => {
                const img = b.image_url?.startsWith('/uploads') ? `http://localhost:5000${b.image_url}` : (b.image_url || 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80');

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${b.name}" class="admin-thumb" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=200&q=80';" />
                    </td>
                    <td><strong>${b.name}</strong></td>
                    <td><span class="badge badge-admin">${b.type?.toUpperCase()}</span></td>
                    <td>${b.habitat}</td>
                    <td><span class="badge badge-user">${b.conservation_status}</span></td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-bio" data-id="${b.id}">Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-bio" data-id="${b.id}">Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-bio');
    if (addBtn) {
      addBtn.addEventListener('click', () => openBiodiversityFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-bio');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = items.find(x => x.id == id);
        openBiodiversityFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-bio');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus data spesies ID #${id}?`)) {
          try {
            await BiodiversityService.delete(id);
            showToast('Data biodiversity berhasil dihapus.', 'success');
            await loadBiodiversityManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus data biodiversity.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data biodiversity: ${err.message}</p>
      </div>
    `;
  }
}

function openBiodiversityFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="bio-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-bio-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Data Spesies' : 'Tambah Data Spesies'}</h2>
          <p>Lengkapi informasi flora / fauna di bawah ini</p>
        </div>
        <form class="admin-login-form" id="bio-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Spesies *</label>
              <input type="text" id="bio-name" required value="${item?.name || ''}" placeholder="Komodo / Orangutan" />
            </div>
            <div class="form-group">
              <label>Nama Latin / Ilmiah</label>
              <input type="text" id="bio-latin-name" value="${item?.latin_name || ''}" placeholder="Varanus komodoensis" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Jenis *</label>
              <select id="bio-type">
                <option value="fauna" ${item?.type === 'fauna' ? 'selected' : ''}>Fauna (Hewan)</option>
                <option value="flora" ${item?.type === 'flora' ? 'selected' : ''}>Flora (Tumbuhan)</option>
              </select>
            </div>
            <div class="form-group">
              <label>Status Konservasi *</label>
              <input type="text" id="bio-status" required value="${item?.conservation_status || 'Protected'}" placeholder="Protected / Endangered" />
            </div>
          </div>

          <div class="form-group">
            <label>Habitat *</label>
            <input type="text" id="bio-habitat" required value="${item?.habitat || ''}" placeholder="Hutan Hujan Tropis / Pulau Komodo" />
          </div>

          <div class="form-group">
            <label>Deskripsi *</label>
            <textarea id="bio-desc" rows="3" required>${item?.description || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Spesies</label>
            <input type="file" id="bio-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-bio">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Spesies'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const modal = document.querySelector('#bio-form-modal');
  const closeBtn = document.querySelector('#close-bio-modal');
  const form = document.querySelector('#bio-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-bio');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#bio-name').value.trim());
      formData.append('latin_name', document.querySelector('#bio-latin-name').value.trim());
      formData.append('type', document.querySelector('#bio-type').value);
      formData.append('conservation_status', document.querySelector('#bio-status').value.trim());
      formData.append('habitat', document.querySelector('#bio-habitat').value.trim());
      formData.append('description', document.querySelector('#bio-desc').value.trim());

      const fileInput = document.querySelector('#bio-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await BiodiversityService.update(item.id, formData);
        showToast('Data biodiversity berhasil diperbarui!', 'success');
      } else {
        await BiodiversityService.create(formData);
        showToast('Spesies baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadBiodiversityManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data biodiversity.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Spesies'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA PROVINCE (CRUD PROVINCE)
   ================================================== */
async function loadProvinceManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola Province</h3>
        <button class="btn-add-new" id="btn-add-province">
          <span>+ Tambah Provinsi</span>
        </button>
      </div>
      <p style="color: var(--text-muted);">Memuat data provinsi...</p>
    </div>
  `;

  try {
    const res = await ProvinceService.getAll();
    const provinces = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola Data Provinsi (${provinces.length})</h3>
          <button class="btn-add-new" id="btn-add-province">
            <span>+ Tambah Provinsi</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Nama Provinsi</th>
                <th>Pulau</th>
                <th>Ibu Kota</th>
                <th>Luas Wilayah</th>
                <th>Jumlah Penduduk</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${provinces.map(p => {
                const img = p.image_url?.startsWith('/uploads') ? `http://localhost:5000${p.image_url}` : (p.image_url || 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80');
                const area = new Intl.NumberFormat('id-ID').format(p.area_sqkm || 0) + ' km²';
                const pop = new Intl.NumberFormat('id-ID').format(p.population || 0) + ' jiwa';

                return `
                  <tr>
                    <td>
                      <img src="${img}" alt="${p.name}" class="admin-thumb" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=200&q=80';" />
                    </td>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.island}</td>
                    <td>${p.capital}</td>
                    <td>${area}</td>
                    <td>${pop}</td>
                    <td>
                      <button class="btn-action btn-action-edit btn-edit-prov" data-id="${p.id}">Edit</button>
                      <button class="btn-action btn-action-delete btn-delete-prov" data-id="${p.id}">Hapus</button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const addBtn = container.querySelector('#btn-add-province');
    if (addBtn) {
      addBtn.addEventListener('click', () => openProvinceFormModal(null, container));
    }

    const editBtns = container.querySelectorAll('.btn-edit-prov');
    editBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        const item = provinces.find(x => x.id == id);
        openProvinceFormModal(item, container);
      });
    });

    const deleteBtns = container.querySelectorAll('.btn-delete-prov');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus provinsi ID #${id}?`)) {
          try {
            await ProvinceService.delete(id);
            showToast('Provinsi berhasil dihapus.', 'success');
            await loadProvinceManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus provinsi.', 'error');
          }
        }
      });
    });

  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data provinsi: ${err.message}</p>
      </div>
    `;
  }
}

function openProvinceFormModal(item = null, container) {
  const isEdit = !!item;
  const modalContainer = document.querySelector('#admin-modal-container');
  if (!modalContainer) return;

  const html = `
    <div class="admin-modal-overlay active" id="prov-form-modal">
      <div class="admin-login-card form-modal-card">
        <button class="modal-close-btn" id="close-prov-modal">&times;</button>
        <div class="admin-login-header">
          <h2>${isEdit ? 'Edit Provinsi' : 'Tambah Provinsi'}</h2>
          <p>Lengkapi informasi provinsi di bawah ini</p>
        </div>
        <form class="admin-login-form" id="prov-form" enctype="multipart/form-data">
          <div class="form-grid-2">
            <div class="form-group">
              <label>Nama Provinsi *</label>
              <input type="text" id="prov-name" required value="${item?.name || ''}" placeholder="Bali" />
            </div>
            <div class="form-group">
              <label>Pulau *</label>
              <input type="text" id="prov-island" required value="${item?.island || ''}" placeholder="Nusa Tenggara" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Ibu Kota *</label>
              <input type="text" id="prov-capital" required value="${item?.capital || ''}" placeholder="Denpasar" />
            </div>
            <div class="form-group">
              <label>Luas Wilayah (km²)</label>
              <input type="number" step="0.01" id="prov-area" value="${item?.area_sqkm || 0}" placeholder="5780.06" />
            </div>
          </div>

          <div class="form-group">
            <label>Jumlah Penduduk (jiwa)</label>
            <input type="number" id="prov-pop" value="${item?.population || 0}" placeholder="4317400" />
          </div>

          <div class="form-group">
            <label>Peta SVG / Path Data (Opsional)</label>
            <textarea id="prov-map" rows="2" placeholder="<svg...>">${item?.map_svg || ''}</textarea>
          </div>

          <div class="form-group">
            <label>Upload Foto Provinsi</label>
            <input type="file" id="prov-image-file" accept="image/*" />
          </div>

          <button type="submit" class="btn-admin-submit" id="btn-save-prov">
            <span>${isEdit ? 'Simpan Perubahan' : 'Tambah Provinsi'}</span>
          </button>
        </form>
      </div>
    </div>
  `;

  modalContainer.innerHTML = html;

  const modal = document.querySelector('#prov-form-modal');
  const closeBtn = document.querySelector('#close-prov-modal');
  const form = document.querySelector('#prov-form');

  closeBtn.addEventListener('click', () => modalContainer.innerHTML = '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtn = document.querySelector('#btn-save-prov');

    try {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>Menyimpan...</span>';

      const formData = new FormData();
      formData.append('name', document.querySelector('#prov-name').value.trim());
      formData.append('island', document.querySelector('#prov-island').value.trim());
      formData.append('capital', document.querySelector('#prov-capital').value.trim());
      formData.append('area_sqkm', document.querySelector('#prov-area').value);
      formData.append('population', document.querySelector('#prov-pop').value);
      formData.append('map_svg', document.querySelector('#prov-map').value.trim());

      const fileInput = document.querySelector('#prov-image-file');
      if (fileInput && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      if (isEdit) {
        await ProvinceService.update(item.id, formData);
        showToast('Data provinsi berhasil diperbarui!', 'success');
      } else {
        await ProvinceService.create(formData);
        showToast('Provinsi baru berhasil ditambahkan!', 'success');
      }

      modalContainer.innerHTML = '';
      await loadProvinceManagementTab(container);
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan data provinsi.', 'error');
    } finally {
      saveBtn.disabled = false;
      saveBtn.innerHTML = `<span>${isEdit ? 'Simpan Perubahan' : 'Tambah Provinsi'}</span>`;
    }
  });
}

/* ==================================================
   TAB: KELOLA USER
   ================================================== */
async function loadUserManagementTab(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="data-card">
      <div class="data-card-header">
        <h3 class="data-card-title">Kelola User</h3>
      </div>
      <p style="color: var(--text-muted);">Memuat data pengguna...</p>
    </div>
  `;

  try {
    const res = await AdminService.getUsers();
    const users = res.data || [];

    container.innerHTML = `
      <div class="data-card">
        <div class="data-card-header">
          <h3 class="data-card-title">Kelola User (${users.length})</h3>
        </div>
        <div class="table-responsive">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Role</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${users.map(u => `
                <tr>
                  <td>${u.id}</td>
                  <td>${u.name}</td>
                  <td>${u.email}</td>
                  <td><span class="badge badge-${u.role}">${u.role}</span></td>
                  <td>
                    ${u.role !== 'admin' ? `
                      <button class="btn-action btn-action-delete btn-delete-user" data-id="${u.id}">Hapus</button>
                    ` : '<span style="color: var(--text-subtle); font-size: 0.8rem;">SuperAdmin</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const deleteBtns = container.querySelectorAll('.btn-delete-user');
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Apakah Anda yakin ingin menghapus user ID #${id}?`)) {
          try {
            await AdminService.deleteUser(id);
            showToast(`User ID #${id} berhasil dihapus.`, 'success');
            await loadUserManagementTab(container);
          } catch (err) {
            showToast(err.message || 'Gagal menghapus user.', 'error');
          }
        }
      });
    });
  } catch (err) {
    container.innerHTML = `
      <div class="data-card">
        <p style="color: #ef4444;">Gagal memuat data pengguna: ${err.message}</p>
      </div>
    `;
  }
}
