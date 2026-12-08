const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const router = express.Router();

// POST /api/v1/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'name, email, and password are required.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Role is always assigned as 'customer', ignoring any role sent by client
    const newCustomer = {
      name,
      email: email.toLowerCase(),
      phone: phone || '',
      role: 'customer',
      passwordHashPreview: Boolean(hashedPassword),
    };

    return res.status(201).json({
      success: true,
      message: 'Register endpoint ready (MongoDB persistence will be connected in Phase 4).',
      data: {
        name: newCustomer.name,
        email: newCustomer.email,
        phone: newCustomer.phone,
        role: newCustomer.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'email and password are required.',
      });
    }

    // Placeholder token for Phase 3 testing; MongoDB user lookup & bcrypt.compare wired in Phase 4
    const token = jwt.sign(
      { id: 'phase3-demo-id', role: 'customer' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      success: true,
      message: 'Login endpoint ready (MongoDB verification will be connected in Phase 4).',
      token,
      customer: {
        id: 'phase3-demo-id',
        email: email.toLowerCase(),
        role: 'customer',
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
