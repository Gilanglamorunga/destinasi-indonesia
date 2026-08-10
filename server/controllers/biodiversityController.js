import { BiodiversityModel } from '../models/biodiversityModel.js';

export const getAllBiodiversity = async (req, res) => {
  try {
    const biodiversity = await BiodiversityModel.getAll();
    return res.status(200).json({
      success: true,
      count: biodiversity.length,
      data: biodiversity
    });
  } catch (error) {
    console.error('Error fetching biodiversity:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve biodiversity data.'
    });
  }
};

export const getBiodiversityById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await BiodiversityModel.getById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Biodiversity item not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching biodiversity by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve biodiversity details.'
    });
  }
};

export const createBiodiversity = async (req, res) => {
  try {
    const { name, latin_name, type, category_id, habitat, description, fact, conservation_status, icon } = req.body;

    if (!name || !type || !habitat || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, type, habitat, and description are required fields.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await BiodiversityModel.create({
      name,
      latin_name: latin_name || null,
      type,
      category_id: category_id ? parseInt(category_id, 10) : null,
      habitat,
      description,
      fact: fact || null,
      conservation_status: conservation_status || 'Protected',
      icon: icon || null,
      image_url: image_url || 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80'
    });

    const newItem = await BiodiversityModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Biodiversity created successfully!',
      data: newItem
    });
  } catch (error) {
    console.error('Error creating biodiversity:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create biodiversity entry.'
    });
  }
};

export const updateBiodiversity = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, latin_name, type, category_id, habitat, description, fact, conservation_status, icon } = req.body;

    const existing = await BiodiversityModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Biodiversity item not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await BiodiversityModel.update(id, {
      name: name || existing.name,
      latin_name: latin_name !== undefined ? latin_name : existing.latin_name,
      type: type || existing.type,
      category_id: category_id !== undefined ? (category_id ? parseInt(category_id, 10) : null) : existing.category_id,
      habitat: habitat || existing.habitat,
      description: description || existing.description,
      fact: fact !== undefined ? fact : existing.fact,
      conservation_status: conservation_status || existing.conservation_status,
      icon: icon !== undefined ? icon : existing.icon,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Biodiversity updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating biodiversity:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update biodiversity entry.'
    });
  }
};

export const deleteBiodiversity = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await BiodiversityModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Biodiversity item not found.'
      });
    }

    await BiodiversityModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Biodiversity deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting biodiversity:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete biodiversity entry.'
    });
  }
};
