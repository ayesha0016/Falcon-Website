import express from 'express';
import pool from '../config/db.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public: Search & filter active properties
router.get('/', async (req, res) => {
  const { purpose, city, property_type, max_price, bedrooms } = req.query;
  let query = `
    SELECT p.*, u.full_name AS dealer_name, u.agency_name, u.phone AS dealer_phone, u.is_verified
    FROM properties p
    JOIN users u ON p.dealer_id = u.id
    WHERE p.status = 'Active'
  `;
  const params = [];

  if (purpose) { query += ' AND p.purpose = ?'; params.push(purpose); }
  if (city) { query += ' AND p.city = ?'; params.push(city); }
  if (property_type) { query += ' AND p.property_type = ?'; params.push(property_type); }
  if (max_price) { query += ' AND p.price <= ?'; params.push(Number(max_price)); }
  if (bedrooms && bedrooms !== 'Any') { query += ' AND p.bedrooms >= ?'; params.push(Number(bedrooms)); }

  query += ' ORDER BY p.created_at DESC';

  try {
    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Public: Single property details + increment view count
router.get('/:id', async (req, res) => {
  try {
    await pool.query('UPDATE properties SET views = views + 1 WHERE id = ?', [req.params.id]);
    const [rows] = await pool.query(
      `SELECT p.*, u.full_name AS dealer_name, u.agency_name, u.phone AS dealer_phone, u.is_verified
       FROM properties p JOIN users u ON p.dealer_id = u.id WHERE p.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Property not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer: Get own listings + inquiry counts
router.get('/dealer/my-listings', protect, authorizeRoles('dealer', 'admin'), async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, (SELECT COUNT(*) FROM inquiries i WHERE i.property_id = p.id) AS inquiry_count
       FROM properties p WHERE p.dealer_id = ? ORDER BY p.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer: Create listing
router.post('/', protect, authorizeRoles('dealer', 'admin'), async (req, res) => {
  const { title, purpose, property_type, city, location, price, price_label, area_size, bedrooms, bathrooms, description, image_url } = req.body;
  try {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const [result] = await pool.query(
      `INSERT INTO properties 
       (dealer_id, title, purpose, property_type, city, location, price, price_label, area_size, bedrooms, bathrooms, description, image_url, status, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending review', ?)`,
      [req.user.id, title, purpose, property_type, city, location, price, price_label, area_size, bedrooms || 0, bathrooms || 0, description, image_url || '', expiresAt]
    );
    res.status(201).json({ id: result.insertId, message: 'Listing submitted for admin review' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer: Delete own listing
router.delete('/:id', protect, authorizeRoles('dealer', 'admin'), async (req, res) => {
  try {
    await pool.query('DELETE FROM properties WHERE id = ? AND dealer_id = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;