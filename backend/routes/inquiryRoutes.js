// backend/routes/inquiryRoutes.js
import express from 'express';
import pool from '../config/db.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Buyer sends inquiry
router.post('/', protect, async (req, res) => {
  const { property_id, dealer_id, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO inquiries (property_id, buyer_id, dealer_id, message) VALUES (?, ?, ?, ?)',
      [property_id, req.user.id, dealer_id, message]
    );
    res.status(201).json({ message: 'Inquiry sent to dealer' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer gets inquiries
router.get('/dealer', protect, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT i.*, p.title AS property_title, u.full_name AS buyer_name, u.phone AS buyer_phone
       FROM inquiries i
       JOIN properties p ON i.property_id = p.id
       JOIN users u ON i.buyer_id = u.id
       WHERE i.dealer_id = ? ORDER BY i.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer replies to inquiry
router.put('/:id/reply', protect, async (req, res) => {
  try {
    await pool.query(
      "UPDATE inquiries SET dealer_reply = ?, status = 'Replied' WHERE id = ? AND dealer_id = ?",
      [req.body.reply, req.params.id, req.user.id]
    );
    res.json({ message: 'Reply sent' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Buyer gets own inquiries
router.get('/buyer', protect, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT i.*, p.title AS property_title, p.price_label, u.agency_name
       FROM inquiries i
       JOIN properties p ON i.property_id = p.id
       JOIN users u ON i.dealer_id = u.id
       WHERE i.buyer_id = ? ORDER BY i.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;