import { query } from '../config/db.js';

export const CultureModel = {
  getAll: async () => {
    return await query(`
      SELECT c.*, p.name as province_name 
      FROM cultures c 
      LEFT JOIN provinces p ON c.province_id = p.id 
      ORDER BY c.id DESC
    `);
  },

  getById: async (id) => {
    const rows = await query(`
      SELECT c.*, p.name as province_name 
      FROM cultures c 
      LEFT JOIN provinces p ON c.province_id = p.id 
      WHERE c.id = ?
    `, [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { province_id, name, type, origin, description, image_url } = data;
    const result = await query(
      `INSERT INTO cultures (province_id, name, type, origin, description, image_url) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [province_id || null, name, type, origin || null, description, image_url || null]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await CultureModel.getById(id);
    if (!existing) return null;

    const { province_id, name, type, origin, description, image_url } = data;

    await query(
      `UPDATE cultures SET 
        province_id = ?, 
        name = ?, 
        type = ?, 
        origin = ?,
        description = ?, 
        image_url = ? 
       WHERE id = ?`,
      [
        province_id !== undefined ? province_id : existing.province_id,
        name || existing.name,
        type || existing.type,
        origin !== undefined ? origin : existing.origin,
        description || existing.description,
        image_url || existing.image_url,
        id
      ]
    );
    return await CultureModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM cultures WHERE id = ?', [id]);
  }
};
