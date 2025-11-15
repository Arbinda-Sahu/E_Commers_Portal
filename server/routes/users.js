const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/sellers
// @desc    Get all sellers
// @access  Public
router.get('/sellers', async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const sellers = await User.find({ 
      role: 'seller', 
      isActive: true 
    })
    .select('name email avatar')
    .sort({ name: 1 })
    .skip(skip)
    .limit(parseInt(limit));

    const total = await User.countDocuments({ role: 'seller', isActive: true });

    res.json({
      sellers,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalSellers: total
      }
    });
  } catch (error) {
    console.error('Get sellers error:', error);
    res.status(500).json({ message: 'Server error while fetching sellers' });
  }
});

// @route   GET /api/users/sellers/:id
// @desc    Get seller profile with products
// @access  Public
router.get('/sellers/:id', async (req, res) => {
  try {
    const seller = await User.findById(req.params.id)
      .select('name email avatar phone address');

    if (!seller || seller.role !== 'seller' || !seller.isActive) {
      return res.status(404).json({ message: 'Seller not found' });
    }

    const { page = 1, limit = 12 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product.find({ 
      seller: req.params.id, 
      isActive: true 
    })
    .populate('category', 'name')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

    const totalProducts = await Product.countDocuments({ 
      seller: req.params.id, 
      isActive: true 
    });

    // Get seller statistics
    const totalOrders = await Order.countDocuments({ 'items.seller': req.params.id });
    const totalSales = await Order.aggregate([
      { $match: { 'items.seller': seller._id, status: 'delivered' } },
      { $unwind: '$items' },
      { $match: { 'items.seller': seller._id } },
      { $group: { _id: null, total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } }
    ]);

    res.json({
      seller,
      products,
      statistics: {
        totalProducts,
        totalOrders,
        totalSales: totalSales.length > 0 ? totalSales[0].total : 0
      },
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalProducts / parseInt(limit)),
        totalProducts
      }
    });
  } catch (error) {
    console.error('Get seller profile error:', error);
    res.status(500).json({ message: 'Server error while fetching seller profile' });
  }
});

// @route   GET /api/users/dashboard
// @desc    Get user dashboard data
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const userRole = req.user.role;

    let dashboardData = {};

    if (userRole === 'buyer') {
      // Buyer dashboard
      const totalOrders = await Order.countDocuments({ customer: userId });
      const recentOrders = await Order.find({ customer: userId })
        .populate('items.product', 'name images')
        .sort({ createdAt: -1 })
        .limit(5);

      const totalSpent = await Order.aggregate([
        { $match: { customer: userId, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]);

      dashboardData = {
        totalOrders,
        totalSpent: totalSpent.length > 0 ? totalSpent[0].total : 0,
        recentOrders
      };
    } else if (userRole === 'seller') {
      // Seller dashboard
      const totalProducts = await Product.countDocuments({ seller: userId });
      const activeProducts = await Product.countDocuments({ seller: userId, isActive: true });
      const totalOrders = await Order.countDocuments({ 'items.seller': userId });
      const pendingOrders = await Order.countDocuments({ 
        'items.seller': userId, 
        status: { $in: ['pending', 'confirmed', 'processing'] } 
      });

      const totalSales = await Order.aggregate([
        { $match: { 'items.seller': userId, status: 'delivered' } },
        { $unwind: '$items' },
        { $match: { 'items.seller': userId } },
        { $group: { _id: null, total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } }
      ]);

      const recentOrders = await Order.find({ 'items.seller': userId })
        .populate('customer', 'name email')
        .populate('items.product', 'name images')
        .sort({ createdAt: -1 })
        .limit(5);

      const lowStockProducts = await Product.find({ 
        seller: userId, 
        stock: { $lte: 5 }, 
        isActive: true 
      }).select('name stock');

      dashboardData = {
        totalProducts,
        activeProducts,
        totalOrders,
        pendingOrders,
        totalSales: totalSales.length > 0 ? totalSales[0].total : 0,
        recentOrders,
        lowStockProducts
      };
    } else if (userRole === 'admin') {
      // Admin dashboard
      const totalUsers = await User.countDocuments();
      const totalSellers = await User.countDocuments({ role: 'seller' });
      const totalBuyers = await User.countDocuments({ role: 'buyer' });
      const totalProducts = await Product.countDocuments();
      const totalOrders = await Order.countDocuments();

      const recentOrders = await Order.find()
        .populate('customer', 'name email')
        .populate('items.product', 'name images')
        .sort({ createdAt: -1 })
        .limit(10);

      const totalRevenue = await Order.aggregate([
        { $match: { status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]);

      dashboardData = {
        totalUsers,
        totalSellers,
        totalBuyers,
        totalProducts,
        totalOrders,
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        recentOrders
      };
    }

    res.json(dashboardData);
  } catch (error) {
    console.error('Get dashboard error:', error);
    res.status(500).json({ message: 'Server error while fetching dashboard data' });
  }
});

// @route   GET /api/users/profile/:id
// @desc    Get user profile by ID
// @access  Private
router.get('/profile/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Only allow users to view their own profile or admin to view any profile
    if (user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this profile' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ message: 'Server error while fetching user profile' });
  }
});

// @route   PUT /api/users/:id/status
// @desc    Update user status (admin only)
// @access  Private (Admin only)
router.put('/:id/status', auth, authorize('admin'), [
  body('isActive').isBoolean().withMessage('isActive must be a boolean')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = req.body.isActive;
    await user.save();

    res.json({
      message: 'User status updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive
      }
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ message: 'Server error while updating user status' });
  }
});

module.exports = router;
