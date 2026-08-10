import { TimelineModel } from '../models/timelineModel.js';

export const getAllTimeline = async (req, res) => {
  try {
    const timeline = await TimelineModel.getAll();
    return res.status(200).json({
      success: true,
      count: timeline.length,
      data: timeline
    });
  } catch (error) {
    console.error('Error fetching timeline:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve timeline data.'
    });
  }
};

export const getTimelineById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await TimelineModel.getById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Timeline item not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching timeline by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve timeline details.'
    });
  }
};

export const createTimeline = async (req, res) => {
  try {
    const { year, title, description } = req.body;

    if (!year || !title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Year, title, and description are required fields.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await TimelineModel.create({
      year,
      title,
      description,
      image_url: image_url || 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80'
    });

    const newItem = await TimelineModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Timeline item created successfully!',
      data: newItem
    });
  } catch (error) {
    console.error('Error creating timeline item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create timeline item.'
    });
  }
};

export const updateTimeline = async (req, res) => {
  try {
    const { id } = req.params;
    const { year, title, description } = req.body;

    const existing = await TimelineModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Timeline item not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await TimelineModel.update(id, {
      year: year || existing.year,
      title: title || existing.title,
      description: description || existing.description,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Timeline item updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating timeline item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update timeline item.'
    });
  }
};

export const deleteTimeline = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await TimelineModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Timeline item not found.'
      });
    }

    await TimelineModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Timeline item deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting timeline item:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete timeline item.'
    });
  }
};
