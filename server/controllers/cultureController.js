import { CultureModel } from '../models/cultureModel.js';

export const getAllCultures = async (req, res) => {
  try {
    const cultures = await CultureModel.getAll();
    return res.status(200).json({
      success: true,
      count: cultures.length,
      data: cultures
    });
  } catch (error) {
    console.error('Error fetching cultures:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve cultures.'
    });
  }
};

export const getCultureById = async (req, res) => {
  try {
    const { id } = req.params;
    const culture = await CultureModel.getById(id);
    if (!culture) {
      return res.status(404).json({
        success: false,
        message: 'Culture not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: culture
    });
  } catch (error) {
    console.error('Error fetching culture by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve culture details.'
    });
  }
};

export const createCulture = async (req, res) => {
  try {
    const { province_id, name, type, origin, description } = req.body;

    if (!name || !type || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, type, and description are required fields.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await CultureModel.create({
      province_id: province_id ? parseInt(province_id, 10) : null,
      name,
      type,
      origin: origin || null,
      description,
      image_url: image_url || 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80'
    });

    const newCulture = await CultureModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Culture created successfully!',
      data: newCulture
    });
  } catch (error) {
    console.error('Error creating culture:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create culture.'
    });
  }
};

export const updateCulture = async (req, res) => {
  try {
    const { id } = req.params;
    const { province_id, name, type, origin, description } = req.body;

    const existing = await CultureModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Culture not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await CultureModel.update(id, {
      province_id: province_id ? parseInt(province_id, 10) : existing.province_id,
      name: name || existing.name,
      type: type || existing.type,
      origin: origin !== undefined ? origin : existing.origin,
      description: description || existing.description,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Culture updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating culture:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update culture.'
    });
  }
};

export const deleteCulture = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await CultureModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Culture not found.'
      });
    }

    await CultureModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Culture deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting culture:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete culture.'
    });
  }
};
