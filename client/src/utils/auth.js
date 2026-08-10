// Client Auth Store
const TOKEN_KEY = 'ie_auth_token';
const USER_KEY = 'ie_user_data';

export const AuthStore = {
  getToken: () => localStorage.getItem(TOKEN_KEY),

  setToken: (token) => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  },

  getUser: () => {
    const raw = localStorage.getItem(USER_KEY);
    try {
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  setUser: (user) => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  },

  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),

  isAdmin: () => {
    const user = AuthStore.getUser();
    return user && user.role === 'admin';
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
};
