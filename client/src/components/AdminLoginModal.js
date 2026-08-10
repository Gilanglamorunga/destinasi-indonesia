import { AuthService } from '../services/api.js';
import { AuthStore } from '../utils/auth.js';
import { showToast } from '../utils/toast.js';

export function AdminLoginModal() {
  return `
    <div class="admin-modal-overlay" id="admin-login-modal">
      <div class="admin-login-card">
        <button class="modal-close-btn" id="close-login-modal" aria-label="Close Login Modal">&times;</button>
        <div class="admin-login-header">
          <h2>Admin Login</h2>
          <p>Masuk ke Dashboard Indonesia Explorer</p>
        </div>
        <form class="admin-login-form" id="admin-login-form">
          <div class="form-group">
            <label for="admin-email">Email Admin</label>
            <input type="email" id="admin-email" placeholder="admin@indonesiaexplorer.com" required value="admin@indonesiaexplorer.com" />
          </div>
          <div class="form-group">
            <label for="admin-password">Password</label>
            <input type="password" id="admin-password" placeholder="••••••••" required value="admin123" />
          </div>
          <button type="submit" class="btn-admin-submit" id="btn-login-submit">
            <span>Masuk Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

export function initAdminLoginModal(onLoginSuccess) {
  const modal = document.querySelector('#admin-login-modal');
  const closeBtn = document.querySelector('#close-login-modal');
  const form = document.querySelector('#admin-login-form');

  const closeModal = () => {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.querySelector('#admin-email').value.trim();
      const password = document.querySelector('#admin-password').value;
      const submitBtn = document.querySelector('#btn-login-submit');

      try {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Authenticating...</span>';

        const result = await AuthService.login(email, password);

        if (result.success) {
          AuthStore.setToken(result.data.token);
          AuthStore.setUser(result.data.user);

          showToast(`Selamat datang kembali, ${result.data.user.name}!`, 'success');
          modal.classList.remove('active');

          if (typeof onLoginSuccess === 'function') {
            onLoginSuccess(result.data.user);
          }
        }
      } catch (error) {
        showToast(error.message || 'Login gagal. Periksa email & password.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Masuk Dashboard</span>';
      }
    });
  }
}
