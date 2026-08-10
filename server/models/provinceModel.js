import { query } from '../config/db.js';

export const ProvinceModel = {
  getAll: async () => {
    return await query('SELECT * FROM provinces ORDER BY name ASC');
  },

  getById: async (id) => {
    const rows = await query('SELECT * FROM provinces WHERE id = ?', [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const { name, island, capital, region, area_sqkm, population, spots, culinary, description, map_svg, image_url } = data;
    const result = await query(
      `INSERT INTO provinces (name, island, capital, region, area_sqkm, population, spots, culinary, description, map_svg, image_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        island,
        capital,
        region || null,
        area_sqkm || 0,
        population || 0,
        spots ? (typeof spots === 'string' ? spots : JSON.stringify(spots)) : null,
        culinary ? (typeof culinary === 'string' ? culinary : JSON.stringify(culinary)) : null,
        description || null,
        map_svg || null,
        image_url || null
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const existing = await ProvinceModel.getById(id);
    if (!existing) return null;

    const { name, island, capital, region, area_sqkm, population, spots, culinary, description, map_svg, image_url } = data;

    await query(
      `UPDATE provinces SET 
        name = ?, 
        island = ?, 
        capital = ?, 
        region = ?,
        area_sqkm = ?, 
        population = ?, 
        spots = ?,
        culinary = ?,
        description = ?,
        map_svg = ?, 
        image_url = ? 
       WHERE id = ?`,
      [
        name || existing.name,
        island || existing.island,
        capital || existing.capital,
        region !== undefined ? region : existing.region,
        area_sqkm !== undefined ? area_sqkm : existing.area_sqkm,
        population !== undefined ? population : existing.population,
        spots !== undefined ? (typeof spots === 'string' ? spots : JSON.stringify(spots)) : existing.spots,
        culinary !== undefined ? (typeof culinary === 'string' ? culinary : JSON.stringify(culinary)) : existing.culinary,
        description !== undefined ? description : existing.description,
        map_svg !== undefined ? map_svg : existing.map_svg,
        image_url || existing.image_url,
        id
      ]
    );
    return await ProvinceModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM provinces WHERE id = ?', [id]);
  }
};
