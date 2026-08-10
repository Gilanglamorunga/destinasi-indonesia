import { query } from '../config/db.js';

export const GalleryModel = {
  getAll: async () => {
    return await query('SELECT * FROM gallery ORDER BY id DESC');
  },

  getById: async (id) => {
    const rows = await query('SELECT * FROM gallery WHERE id = ?', [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { title, category, image_url } = data;
    const result = await query(
      `INSERT INTO gallery (title, category, image_url) 
       VALUES (?, ?, ?)`,
      [
        title || 'Untitled',
        category || 'General',
        image_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await GalleryModel.getById(id);
    if (!existing) return null;

    const { title, category, image_url } = data;

    await query(
      `UPDATE gallery SET 
        title = ?, 
        category = ?, 
        image_url = ? 
       WHERE id = ?`,
      [
        title || existing.title,
        category || existing.category,
        image_url || existing.image_url,
        id
      ]
    );
    return await GalleryModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM gallery WHERE id = ?', [id]);
  }
};
