const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { submitApplication, getMyApplications, getApplicationById } = require('../controllers/transferController');
router.post('/apply', protect, submitApplication);
router.get('/my-applications', protect, getMyApplications);
router.get('/:id', protect, getApplicationById);
module.exports = router;
