import { query } from '../config/db.js';

export const CulinaryModel = {
  getAll: async () => {
    return await query(`
      SELECT c.*, p.name as province_name 
      FROM culinary c 
      LEFT JOIN provinces p ON c.province_id = p.id 
      ORDER BY c.id DESC
    `);
  },

  getById: async (id) => {
    const rows = await query(`
      SELECT c.*, p.name as province_name 
      FROM culinary c 
      LEFT JOIN provinces p ON c.province_id = p.id 
      WHERE c.id = ?
    `, [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { province_id, name, origin, description, history, ingredients, recipe, prep_time, rating, price, image_url } = data;
    const result = await query(
      `INSERT INTO culinary (
        province_id, name, origin, description, history, ingredients, recipe, prep_time, rating, price, image_url
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        province_id || null,
        name,
        origin || null,
        description,
        history || null,
        ingredients ? (typeof ingredients === 'string' ? ingredients : JSON.stringify(ingredients)) : null,
        recipe ? (typeof recipe === 'string' ? recipe : JSON.stringify(recipe)) : null,
        prep_time || null,
        rating || '4.8 ⭐',
        price || 0,
        image_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await CulinaryModel.getById(id);
    if (!existing) return null;

    const { province_id, name, origin, description, history, ingredients, recipe, prep_time, rating, price, image_url } = data;

    await query(
      `UPDATE culinary SET 
        province_id = ?, 
        name = ?, 
        origin = ?,
        description = ?, 
        history = ?,
        ingredients = ?,
        recipe = ?,
        prep_time = ?,
        rating = ?,
        price = ?, 
        image_url = ? 
       WHERE id = ?`,
      [
        province_id !== undefined ? province_id : existing.province_id,
        name || existing.name,
        origin !== undefined ? origin : existing.origin,
        description || existing.description,
        history !== undefined ? history : existing.history,
        ingredients !== undefined ? (typeof ingredients === 'string' ? ingredients : JSON.stringify(ingredients)) : existing.ingredients,
        recipe !== undefined ? (typeof recipe === 'string' ? recipe : JSON.stringify(recipe)) : existing.recipe,
        prep_time !== undefined ? prep_time : existing.prep_time,
        rating !== undefined ? rating : existing.rating,
        price !== undefined ? price : existing.price,
        image_url || existing.image_url,
        id
      ]
    );
    return await CulinaryModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM culinary WHERE id = ?', [id]);
  }
};
