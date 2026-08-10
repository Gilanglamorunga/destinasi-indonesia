import { query } from '../config/db.js';

export const DestinationModel = {
  getAll: async () => {
    return await query(`
      SELECT d.*, p.name as province_name 
      FROM destinations d 
      LEFT JOIN provinces p ON d.province_id = p.id 
      ORDER BY d.id DESC
    `);
  },

  getById: async (id) => {
    const rows = await query(`
      SELECT d.*, p.name as province_name 
      FROM destinations d 
      LEFT JOIN provinces p ON d.province_id = p.id 
      WHERE d.id = ?
    `, [id]);
    return rows[0] || null;
  },

  create: async (data) => {
    const {
      province_id,
      name,
      island,
      category,
      description,
      overview,
      ticket_price,
      budget,
      operating_hours,
      best_time,
      activities,
      culinary,
      transport,
      highlights,
      gmaps_link,
      latitude,
      longitude,
      image_url,
      video_url
    } = data;

    const result = await query(`
      INSERT INTO destinations (
        province_id, name, island, category, description, overview,
        ticket_price, budget, operating_hours, best_time,
        activities, culinary, transport, highlights,
        gmaps_link, latitude, longitude, image_url, video_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      province_id || null,
      name,
      island,
      category,
      description,
      overview || null,
      ticket_price || 0,
      budget || null,
      operating_hours || '08:00 - 17:00',
      best_time || null,
      activities ? JSON.stringify(activities) : null,
      culinary ? JSON.stringify(culinary) : null,
      transport || null,
      highlights ? JSON.stringify(highlights) : null,
      gmaps_link || null,
      latitude || null,
      longitude || null,
      image_url || null,
      video_url || null
    ]);

    return result.insertId;
  },

  update: async (id, data) => {
    const {
      province_id,
      name,
      island,
      category,
      description,
      overview,
      ticket_price,
      budget,
      operating_hours,
      best_time,
      activities,
      culinary,
      transport,
      highlights,
      gmaps_link,
      latitude,
      longitude,
      image_url,
      video_url
    } = data;

    // Fetch existing destination to preserve previous image/video if not provided
    const existing = await DestinationModel.getById(id);
    if (!existing) return null;

    await query(`
      UPDATE destinations SET
        province_id = ?,
        name = ?,
        island = ?,
        category = ?,
        description = ?,
        overview = ?,
        ticket_price = ?,
        budget = ?,
        operating_hours = ?,
        best_time = ?,
        activities = ?,
        culinary = ?,
        transport = ?,
        highlights = ?,
        gmaps_link = ?,
        latitude = ?,
        longitude = ?,
        image_url = ?,
        video_url = ?
      WHERE id = ?
    `, [
      province_id !== undefined ? province_id : existing.province_id,
      name || existing.name,
      island || existing.island,
      category || existing.category,
      description || existing.description,
      overview !== undefined ? overview : existing.overview,
      ticket_price !== undefined ? ticket_price : existing.ticket_price,
      budget !== undefined ? budget : existing.budget,
      operating_hours || existing.operating_hours,
      best_time !== undefined ? best_time : existing.best_time,
      activities !== undefined ? (typeof activities === 'string' ? activities : JSON.stringify(activities)) : existing.activities,
      culinary !== undefined ? (typeof culinary === 'string' ? culinary : JSON.stringify(culinary)) : existing.culinary,
      transport !== undefined ? transport : existing.transport,
      highlights !== undefined ? (typeof highlights === 'string' ? highlights : JSON.stringify(highlights)) : existing.highlights,
      gmaps_link !== undefined ? gmaps_link : existing.gmaps_link,
      latitude !== undefined ? latitude : existing.latitude,
      longitude !== undefined ? longitude : existing.longitude,
      image_url || existing.image_url,
      video_url || existing.video_url,
      id
    ]);

    return await DestinationModel.getById(id);
  },

  delete: async (id) => {
    return await query('DELETE FROM destinations WHERE id = ?', [id]);
  }
};
