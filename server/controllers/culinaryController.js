import { CulinaryModel } from '../models/culinaryModel.js';

export const getAllCulinary = async (req, res) => {
  try {
    const culinary = await CulinaryModel.getAll();
    return res.status(200).json({
      success: true,
      count: culinary.length,
      data: culinary
    });
  } catch (error) {
    console.error('Error fetching culinary:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve culinary data.'
    });
  }
};

export const getCulinaryById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await CulinaryModel.getById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Culinary item not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching culinary by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve culinary details.'
    });
  }
};

export const createCulinary = async (req, res) => {
  try {
    const { province_id, name, origin, description, history, ingredients, recipe, prep_time, rating, price } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name and description are required fields.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await CulinaryModel.create({
      province_id: province_id ? parseInt(province_id, 10) : null,
      name,
      origin: origin || null,
      description,
      history: history || null,
      ingredients: ingredients || null,
      recipe: recipe || null,
      prep_time: prep_time || null,
      rating: rating || '4.8 ⭐',
      price: price ? parseFloat(price) : 0,
      image_url: image_url || 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80'
    });

    const newItem = await CulinaryModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Culinary item created successfully!',
      data: newItem
    });
  } catch (error) {
    console.error('Error creating culinary item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create culinary entry.'
    });
  }
};

export const updateCulinary = async (req, res) => {
  try {
    const { id } = req.params;
    const { province_id, name, origin, description, history, ingredients, recipe, prep_time, rating, price } = req.body;

    const existing = await CulinaryModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Culinary item not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await CulinaryModel.update(id, {
      province_id: province_id ? parseInt(province_id, 10) : existing.province_id,
      name: name || existing.name,
      origin: origin !== undefined ? origin : existing.origin,
      description: description || existing.description,
      history: history !== undefined ? history : existing.history,
      ingredients: ingredients !== undefined ? ingredients : existing.ingredients,
      recipe: recipe !== undefined ? recipe : existing.recipe,
      prep_time: prep_time !== undefined ? prep_time : existing.prep_time,
      rating: rating !== undefined ? rating : existing.rating,
      price: price !== undefined ? parseFloat(price) : existing.price,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Culinary item updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating culinary item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update culinary entry.'
    });
  }
};

export const deleteCulinary = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await CulinaryModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Culinary item not found.'
      });
    }

    await CulinaryModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Culinary item deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting culinary item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete culinary entry.'
    });
  }
};
