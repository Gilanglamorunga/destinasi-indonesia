import { query } from '../config/db.js';

export const TimelineModel = {
  getAll: async () => {
    return await query('SELECT * FROM timeline ORDER BY id ASC');
  },

  getById: async (id) => {
    const rows = await query('SELECT * FROM timeline WHERE id = ?', [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { year, title, description, image_url } = data;
    const result = await query(
      `INSERT INTO timeline (year, title, description, image_url) 
       VALUES (?, ?, ?, ?)`,
      [
        year,
        title,
        description,
        image_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await TimelineModel.getById(id);
    if (!existing) return null;

    const { year, title, description, image_url } = data;

    await query(
      `UPDATE timeline SET 
        year = ?, 
        title = ?, 
        description = ?, 
        image_url = ? 
       WHERE id = ?`,
      [
        year || existing.year,
        title || existing.title,
        description || existing.description,
        image_url || existing.image_url,
        id
      ]
    );
    return await TimelineModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM timeline WHERE id = ?', [id]);
  }
};
