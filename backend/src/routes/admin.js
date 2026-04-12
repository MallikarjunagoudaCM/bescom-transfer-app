const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');
const HIERARCHY = require('../utils/masterData');

// Create office admin or HR officer
router.post('/create-officer', protect, authorize('hr_corporate'), async (req, res) => {
  try {
    const user = await User.create({ ...req.body, isVerified: true });
    res.status(201).json({ success: true, user: user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Toggle user active/inactive
router.put('/users/:id/toggle-active', protect, authorize('hr_corporate'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.json({ success: true, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get org hierarchy master data (public - used by frontend dropdowns)
router.get('/hierarchy', (req, res) => {
  res.json({ success: true, data: HIERARCHY });
});

// List all users (HR only)
router.get('/users', protect, authorize('hr_corporate'), async (req, res) => {
  try {
    const { role, page = 1, limit = 50, search } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { employeeId: { $regex: search, $options: 'i' } }
    ];
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [users, total] = await Promise.all([
      User.find(filter).select('-password').skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 }),
      User.countDocuments(filter)
    ]);
    res.json({ success: true, users, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
