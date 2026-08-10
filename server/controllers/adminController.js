import { query } from '../config/db.js';
import { UserModel } from '../models/userModel.js';

export const getDashboardStats = async (req, res) => {
  try {
    // Helper: safely count a table (returns 0 if table doesn't exist yet)
    const safeCount = async (table) => {
      try {
        const rows = await query(`SELECT COUNT(*) as total FROM \`${table}\``);
        return rows[0]?.total || 0;
      } catch {
        return 0;
      }
    };

    const [totalDestinations, totalUsers, totalGallery, totalFestivals,
           totalComments, totalCultures, totalBiodiversity, totalCulinary,
           totalProvinces, totalNews] = await Promise.all([
      safeCount('destinations'),
      safeCount('users'),
      safeCount('gallery'),
      safeCount('festivals'),
      safeCount('comments'),
      safeCount('cultures'),
      safeCount('biodiversity'),
      safeCount('culinary'),
      safeCount('provinces'),
      safeCount('news')
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalDestinations,
        totalUsers,
        totalGallery,
        totalFestivals,
        totalComments,
        totalCultures,
        totalBiodiversity,
        totalCulinary,
        totalProvinces,
        totalNews
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve admin dashboard statistics.'
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.getAllUsers();
    return res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve users.'
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting self
    if (parseInt(id, 10) === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own admin account.'
      });
    }

    await UserModel.deleteUser(id);
    return res.status(200).json({
      success: true,
      message: 'User deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete user.'
    });
  }
};
