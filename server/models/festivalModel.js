import { query } from '../config/db.js';

export const FestivalModel = {
  getAll: async () => {
    return await query(`
      SELECT f.*, p.name as province_name 
      FROM festivals f 
      LEFT JOIN provinces p ON f.province_id = p.id 
      ORDER BY f.date DESC
    `);
  },

  getById: async (id) => {
    const rows = await query(`
      SELECT f.*, p.name as province_name 
      FROM festivals f 
      LEFT JOIN provinces p ON f.province_id = p.id 
      WHERE f.id = ?
    `, [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { province_id, name, month, date, location, description, poster_url } = data;
    const result = await query(
      `INSERT INTO festivals (province_id, name, month, date, location, description, poster_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        province_id || null,
        name,
        month || null,
        date || null,
        location,
        description,
        poster_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await FestivalModel.getById(id);
    if (!existing) return null;

    const { province_id, name, month, date, location, description, poster_url } = data;

    await query(
      `UPDATE festivals SET 
        province_id = ?, 
        name = ?, 
        month = ?,
        date = ?, 
        location = ?, 
        description = ?, 
        poster_url = ? 
       WHERE id = ?`,
      [
        province_id !== undefined ? province_id : existing.province_id,
        name || existing.name,
        month !== undefined ? month : existing.month,
        date !== undefined ? date : existing.date,
        location || existing.location,
        description || existing.description,
        poster_url || existing.poster_url,
        id
      ]
    );
    return await FestivalModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM festivals WHERE id = ?', [id]);
  }
};
