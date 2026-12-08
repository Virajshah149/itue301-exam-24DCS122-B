const express = require('express');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

// GET /api/v1/hubs (Public)
router.get('/', async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Hubs endpoint ready (MongoDB & caching will be connected in Phases 4 & 7).',
      data: [],
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/hubs/:id (Agent only)
router.patch('/:id', authGuard, authorize('agent'), async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: `Hub ${req.params.id} update endpoint ready (MongoDB will be connected in Phase 4).`,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
