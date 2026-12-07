// backend/routes/adminRoutes.js
import express from 'express';
import pool from '../config/db.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect, authorizeRoles('admin'));

router.get('/overview', async (req, res) => {
  const [[usersCount]] = await pool.query('SELECT COUNT(*) AS total FROM users');
  const [[dealersCount]] = await pool.query("SELECT COUNT(*) AS total FROM users WHERE role = 'dealer'");
  const [[pendingProps]] = await pool.query("SELECT COUNT(*) AS total FROM properties WHERE status = 'Pending review'");
  const [[activeProps]] = await pool.query("SELECT COUNT(*) AS total FROM properties WHERE status = 'Active'");
  res.json({
    users: usersCount.total,
    dealers: dealersCount.total,
    pendingProperties: pendingProps.total,
    activeProperties: activeProps.total
  });
});

router.get('/properties', async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.*, u.full_name AS dealer_name, u.agency_name 
     FROM properties p JOIN users u ON p.dealer_id = u.id ORDER BY p.created_at DESC`
  );
  res.json(rows);
});

router.patch('/properties/:id/status', async (req, res) => {
  await pool.query('UPDATE properties SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
  res.json({ message: 'Property status updated' });
});

router.get('/users', async (req, res) => {
  const [rows] = await pool.query('SELECT id, full_name, email, phone, role, agency_name, city, is_verified FROM users ORDER BY created_at DESC');
  res.json(rows);
});

router.patch('/users/:id/verify', async (req, res) => {
  await pool.query('UPDATE users SET is_verified = ? WHERE id = ?', [req.body.is_verified, req.params.id]);
  res.json({ message: 'Dealer verification updated' });
});

export default router;