const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');
router.post('/create-officer', protect, authorize('hr_corporate'), async (req, res) => {
  try {
    const user = await User.create({ ...req.body, isVerified: true });
    res.status(201).json({ success: true, user: user.toPublicJSON() });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
router.put('/users/:id/toggle-active', protect, authorize('hr_corporate'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.json({ success: true, isActive: user.isActive });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});
module.exports = router;

const HIERARCHY = require('../utils/masterData');
router.get('/hierarchy', (req, res) => res.json({ success: true, data: HIERARCHY }));
