import { query } from '../config/db.js';

export const UserModel = {
  findByEmail: async (email) => {
    const rows = await query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },

  findById: async (id) => {
    const rows = await query('SELECT id, name, email, role, avatar, created_at FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  },

  create: async ({ name, email, password, role = 'user', avatar = null }) => {
    const result = await query(
      'INSERT INTO users (name, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, role, avatar]
    );
    return result.insertId;
  },

  getAllUsers: async () => {
    return await query('SELECT id, name, email, role, avatar, created_at FROM users ORDER BY id DESC');
  },

  deleteUser: async (id) => {
    return await query('DELETE FROM users WHERE id = ?', [id]);
  }
};
