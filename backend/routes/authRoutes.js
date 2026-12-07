import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import JWT_SECRET from '../config/jwt.js';

const router = express.Router();

// Register (Buyer or Dealer)
router.post('/register', async (req, res) => {
  const { full_name, email, phone, password, role, agency_name, city } = req.body;
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(400).json({ message: 'Email already registered' });

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    const userRole = role === 'dealer' ? 'dealer' : 'buyer';

    const [result] = await pool.query(
      `INSERT INTO users (full_name, email, phone, password_hash, role, agency_name, city) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email, phone, password_hash, userRole, agency_name || null, city || null]
    );

    const token = jwt.sign({ id: result.insertId, role: userRole, email }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      token,
      user: { id: result.insertId, full_name, email, phone, role: userRole, agency_name, city }
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        agency_name: user.agency_name,
        is_verified: user.is_verified
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

export default router;