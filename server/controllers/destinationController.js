import { DestinationModel } from '../models/destinationModel.js';

export const getAllDestinations = async (req, res) => {
  try {
    const destinations = await DestinationModel.getAll();
    return res.status(200).json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    console.error('Error fetching destinations:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve destinations.'
    });
  }
};

export const getDestinationById = async (req, res) => {
  try {
    const { id } = req.params;
    const destination = await DestinationModel.getById(id);
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: destination
    });
  } catch (error) {
    console.error('Error fetching destination by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve destination details.'
    });
  }
};

export const createDestination = async (req, res) => {
  try {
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
      video_url
    } = req.body;

    if (!name || !island || !category || !description) {
      return res.status(400).json({
        success: false,
        message: 'Name, island, category, and description are required fields.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await DestinationModel.create({
      province_id: province_id ? parseInt(province_id, 10) : null,
      name,
      island,
      category,
      description,
      overview: overview || null,
      ticket_price: ticket_price ? parseFloat(ticket_price) : 0,
      budget: budget || null,
      operating_hours,
      best_time: best_time || null,
      activities: activities || null,
      culinary: culinary || null,
      transport: transport || null,
      highlights: highlights || null,
      gmaps_link,
      latitude: latitude ? parseFloat(latitude) : null,
      longitude: longitude ? parseFloat(longitude) : null,
      image_url: image_url || 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80',
      video_url: video_url || null
    });

    const newDestination = await DestinationModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Destination created successfully!',
      data: newDestination
    });
  } catch (error) {
    console.error('Error creating destination:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create destination.'
    });
  }
};

export const updateDestination = async (req, res) => {
  try {
    const { id } = req.params;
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
      video_url
    } = req.body;

    const existing = await DestinationModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updatedDestination = await DestinationModel.update(id, {
      province_id: province_id ? parseInt(province_id, 10) : existing.province_id,
      name: name || existing.name,
      island: island || existing.island,
      category: category || existing.category,
      description: description || existing.description,
      overview: overview !== undefined ? overview : existing.overview,
      ticket_price: ticket_price !== undefined ? parseFloat(ticket_price) : existing.ticket_price,
      budget: budget !== undefined ? budget : existing.budget,
      operating_hours: operating_hours || existing.operating_hours,
      best_time: best_time !== undefined ? best_time : existing.best_time,
      activities: activities !== undefined ? activities : existing.activities,
      culinary: culinary !== undefined ? culinary : existing.culinary,
      transport: transport !== undefined ? transport : existing.transport,
      highlights: highlights !== undefined ? highlights : existing.highlights,
      gmaps_link: gmaps_link !== undefined ? gmaps_link : existing.gmaps_link,
      latitude: latitude !== undefined ? parseFloat(latitude) : existing.latitude,
      longitude: longitude !== undefined ? parseFloat(longitude) : existing.longitude,
      image_url,
      video_url: video_url !== undefined ? video_url : existing.video_url
    });

    return res.status(200).json({
      success: true,
      message: 'Destination updated successfully!',
      data: updatedDestination
    });
  } catch (error) {
    console.error('Error updating destination:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update destination.'
    });
  }
};

export const deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await DestinationModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found.'
      });
    }

    await DestinationModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Destination deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting destination:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete destination.'
    });
  }
};
