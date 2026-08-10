import { query } from '../config/db.js';

export const BiodiversityModel = {
  getAll: async () => {
    return await query('SELECT * FROM biodiversity ORDER BY id DESC');
  },

  getById: async (id) => {
    const rows = await query('SELECT * FROM biodiversity WHERE id = ?', [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { name, latin_name, type, category_id, habitat, description, fact, conservation_status, icon, image_url } = data;
    const result = await query(
      `INSERT INTO biodiversity (name, latin_name, type, category_id, habitat, description, fact, conservation_status, icon, image_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        latin_name || null,
        type || 'fauna',
        category_id || null,
        habitat,
        description,
        fact || null,
        conservation_status || 'Protected',
        icon || null,
        image_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await BiodiversityModel.getById(id);
    if (!existing) return null;

    const { name, latin_name, type, category_id, habitat, description, fact, conservation_status, icon, image_url } = data;

    await query(
      `UPDATE biodiversity SET 
        name = ?, 
        latin_name = ?,
        type = ?, 
        category_id = ?,
        habitat = ?, 
        description = ?, 
        fact = ?,
        conservation_status = ?, 
        icon = ?,
        image_url = ? 
       WHERE id = ?`,
      [
        name || existing.name,
        latin_name !== undefined ? latin_name : existing.latin_name,
        type || existing.type,
        category_id !== undefined ? category_id : existing.category_id,
        habitat || existing.habitat,
        description || existing.description,
        fact !== undefined ? fact : existing.fact,
        conservation_status || existing.conservation_status,
        icon !== undefined ? icon : existing.icon,
        image_url || existing.image_url,
        id
      ]
    );
    return await BiodiversityModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM biodiversity WHERE id = ?', [id]);
  }
};
