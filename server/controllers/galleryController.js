import { GalleryModel } from '../models/galleryModel.js';

export const getAllGallery = async (req, res) => {
  try {
    const gallery = await GalleryModel.getAll();
    return res.status(200).json({
      success: true,
      count: gallery.length,
      data: gallery
    });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve gallery data.'
    });
  }
};

export const getGalleryById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await GalleryModel.getById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching gallery by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve gallery details.'
    });
  }
};

export const createGallery = async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is a required field.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await GalleryModel.create({
      title,
      category: category || 'General',
      image_url: image_url || 'https://images.unsplash.com/photo-1516690561799-46d8f74df9ab?auto=format&fit=crop&w=800&q=80'
    });

    const newItem = await GalleryModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Gallery item created successfully!',
      data: newItem
    });
  } catch (error) {
    console.error('Error creating gallery item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create gallery item.'
    });
  }
};

export const updateGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category } = req.body;

    const existing = await GalleryModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await GalleryModel.update(id, {
      title: title || existing.title,
      category: category || existing.category,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Gallery item updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating gallery item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update gallery item.'
    });
  }
};

export const deleteGallery = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await GalleryModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found.'
      });
    }

    await GalleryModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Gallery item deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete gallery item.'
    });
  }
};
