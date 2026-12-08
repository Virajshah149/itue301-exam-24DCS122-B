const express = require('express');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');

const router = express.Router();

// POST /api/v1/parcels (Customer)
router.post('/', authGuard, authorize('customer'), validateParcel, async (req, res, next) => {
  try {
    return res.status(201).json({
      success: true,
      message: 'Book parcel endpoint ready (MongoDB & charge calculation will be connected in Phase 4).',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/parcels/my (Customer)
router.get('/my', authGuard, authorize('customer'), async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'My parcels endpoint ready (MongoDB query will be connected in Phase 4).',
      data: [],
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/parcels/:id/cancel (Owner only)
router.patch('/:id/cancel', authGuard, async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: `Cancel parcel ${req.params.id} endpoint ready (MongoDB ownership check will be connected in Phase 4).`,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/parcels/:id/status (Agent only)
router.patch('/:id/status', authGuard, authorize('agent'), async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: `Update parcel ${req.params.id} status endpoint ready (MongoDB transition rules will be connected in Phase 4).`,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
