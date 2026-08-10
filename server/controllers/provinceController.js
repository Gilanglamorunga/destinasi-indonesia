import { ProvinceModel } from '../models/provinceModel.js';

export const getAllProvinces = async (req, res) => {
  try {
    const provinces = await ProvinceModel.getAll();
    return res.status(200).json({
      success: true,
      count: provinces.length,
      data: provinces
    });
  } catch (error) {
    console.error('Error fetching provinces:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve provinces.'
    });
  }
};

export const getProvinceById = async (req, res) => {
  try {
    const { id } = req.params;
    const province = await ProvinceModel.getById(id);
    if (!province) {
      return res.status(404).json({
        success: false,
        message: 'Province not found.'
      });
    }

    return res.status(200).json({
      success: true,
      data: province
    });
  } catch (error) {
    console.error('Error fetching province by id:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve province.'
    });
  }
};

export const createProvince = async (req, res) => {
  try {
    const { name, island, capital, region, area_sqkm, population, spots, culinary, description, map_svg } = req.body;

    if (!name || !island || !capital) {
      return res.status(400).json({
        success: false,
        message: 'Name, island, and capital are required.'
      });
    }

    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const newId = await ProvinceModel.create({
      name,
      island,
      capital,
      region: region || null,
      area_sqkm: area_sqkm ? parseFloat(area_sqkm) : 0,
      population: population ? parseInt(population, 10) : 0,
      spots: spots || null,
      culinary: culinary || null,
      description: description || null,
      map_svg,
      image_url: image_url || 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'
    });

    const newProvince = await ProvinceModel.getById(newId);

    return res.status(201).json({
      success: true,
      message: 'Province created successfully!',
      data: newProvince
    });
  } catch (error) {
    console.error('Error creating province:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create province.'
    });
  }
};

export const updateProvince = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, island, capital, region, area_sqkm, population, spots, culinary, description, map_svg } = req.body;

    const existing = await ProvinceModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Province not found.'
      });
    }

    let image_url = req.body.image_url || existing.image_url;
    if (req.file) {
      image_url = `/uploads/${req.file.filename}`;
    }

    const updated = await ProvinceModel.update(id, {
      name: name || existing.name,
      island: island || existing.island,
      capital: capital || existing.capital,
      region: region !== undefined ? region : existing.region,
      area_sqkm: area_sqkm !== undefined ? parseFloat(area_sqkm) : existing.area_sqkm,
      population: population !== undefined ? parseInt(population, 10) : existing.population,
      spots: spots !== undefined ? spots : existing.spots,
      culinary: culinary !== undefined ? culinary : existing.culinary,
      description: description !== undefined ? description : existing.description,
      map_svg: map_svg !== undefined ? map_svg : existing.map_svg,
      image_url
    });

    return res.status(200).json({
      success: true,
      message: 'Province updated successfully!',
      data: updated
    });
  } catch (error) {
    console.error('Error updating province:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update province.'
    });
  }
};

export const deleteProvince = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await ProvinceModel.getById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Province not found.'
      });
    }

    await ProvinceModel.delete(id);
    return res.status(200).json({
      success: true,
      message: 'Province deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting province:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete province.'
    });
  }
};
