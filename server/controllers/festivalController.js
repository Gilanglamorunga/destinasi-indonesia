import { FestivalModel } from '../models/festivalModel.js';

export const getAllFestivals = async (req, res) => {
  try {
    const festivals = await FestivalModel.getAll();
    return res.status(200).json({
      success: true,
      count: festivals.length,
      data: festivals
    });
  } catch (error) {
    console.error('Error fetching festivals:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve festivals.'
    });
  }
};

export const getFestivalById = async (req, res) => {
  try {
    const { id } = req.params;
    const festival = await FestivalModel.getById(id);
    if (!festival) {
      return res.status(404).json({
        success: false,
        message: 'Festival not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: festival
    });
  } catch (error) {
    console.error('Error fetching festival by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve festival details.'
    });
  }
};

export const createFestival = async (req, res) => {
  try {
    const { province_id, name, month, date, location, description } = req.body;

    if (!name || !location || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, location, and description are required fields.'
      });
    }

    let poster_url = req.body.poster_url || null;
    if (req.file) {
      poster_url = `/uploads/${req.file.filename}`;
    }

    const newId = await FestivalModel.create({
      province_id: province_id ? parseInt(province_id, 10) : null,
      name,
      month: month || null,
      date: date || null,
      location,
      description,
      poster_url: poster_url || 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80'
    });

    const newFestival = await FestivalModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Festival created successfully!',
      data: newFestival
    });
  } catch (error) {
    console.error('Error creating festival:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create festival.'
    });
  }
};

export const updateFestival = async (req, res) => {
  try {
    const { id } = req.params;
    const { province_id, name, month, date, location, description } = req.body;

    const existing = await FestivalModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Festival not found.'
      });
    }

    let poster_url = req.body.poster_url || existing.poster_url;
    if (req.file) {
      poster_url = `/uploads/${req.file.filename}`;
    }

    const updated = await FestivalModel.update(id, {
      province_id: province_id ? parseInt(province_id, 10) : existing.province_id,
      name: name || existing.name,
      month: month !== undefined ? month : existing.month,
      date: date !== undefined ? date : existing.date,
      location: location || existing.location,
      description: description || existing.description,
      poster_url
    });

    return res.status(200).json({
      success: true,
      message: 'Festival updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating festival:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update festival.'
    });
  }
};

export const deleteFestival = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await FestivalModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Festival not found.'
      });
    }

    await FestivalModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Festival deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting festival:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete festival.'
    });
  }
};
