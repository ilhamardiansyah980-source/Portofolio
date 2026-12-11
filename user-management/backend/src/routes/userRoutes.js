import { Router } from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import {
  authenticateToken,
  requireAdmin,
  requireAdminOrSelf,
} from '../middleware/auth.js';

const router = Router();
const VALID_ROLES = new Set(['admin', 'user']);
const SALT_ROUNDS = 10;

// All /api/users endpoints require a valid JWT.
router.use(authenticateToken);

// GET /api/users - Admin only: list all users
router.get('/', requireAdmin, async (_req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY id ASC'
    );
    return res.json({ users: rows });
  } catch (err) {
    return next(err);
  }
});

// GET /api/users/:id - Admin can view any user; normal user can only view themselves
router.get('/:id', requireAdminOrSelf, async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [req.targetUserId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    return res.json({ user: rows[0] });
  } catch (err) {
    return next(err);
  }
});

// POST /api/users - Admin only: create a new user
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const { name, email, password, role = 'user' } = req.body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }

    if (!VALID_ROLES.has(role)) {
      return res.status(400).json({ error: "Role must be 'admin' or 'user'." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name.trim(), normalizedEmail, passwordHash, role]
    );

    const [createdRows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [result.insertId]
    );

    return res.status(201).json({ user: createdRows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A user with that email already exists.' });
    }
    return next(err);
  }
});

// PUT /api/users/:id - Admin can edit any user & role; normal user can only edit own name/email/password
router.put('/:id', requireAdminOrSelf, async (req, res, next) => {
  try {
    const [existingRows] = await pool.execute(
      'SELECT id, name, email, role FROM users WHERE id = ?',
      [req.targetUserId]
    );

    if (existingRows.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const existingUser = existingRows[0];
    const { name, email, password, role } = req.body;

    if (req.user.role !== 'admin' && role !== undefined && role !== existingUser.role) {
      return res.status(403).json({ error: 'Forbidden: only admins can change user roles.' });
    }

    const updates = [];
    const params = [];

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({ error: 'Name cannot be empty.' });
      }
      updates.push('name = ?');
      params.push(name.trim());
    }

    if (email !== undefined) {
      if (typeof email !== 'string' || !email.trim()) {
        return res.status(400).json({ error: 'Email cannot be empty.' });
      }
      updates.push('email = ?');
      params.push(email.trim().toLowerCase());
    }

    if (password !== undefined && password !== '') {
      if (typeof password !== 'string') {
        return res.status(400).json({ error: 'Invalid password format.' });
      }
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      updates.push('password_hash = ?');
      params.push(passwordHash);
    }

    if (req.user.role === 'admin' && role !== undefined) {
      if (!VALID_ROLES.has(role)) {
        return res.status(400).json({ error: "Role must be 'admin' or 'user'." });
      }
      updates.push('role = ?');
      params.push(role);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update.' });
    }

    params.push(req.targetUserId);
    await pool.execute(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    const [updatedRows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [req.targetUserId]
    );

    return res.json({ user: updatedRows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A user with that email already exists.' });
    }
    return next(err);
  }
});

// DELETE /api/users/:id - Admin only: delete a user (cannot delete self)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const targetId = Number(req.params.id);
    if (!Number.isInteger(targetId) || targetId <= 0) {
      return res.status(400).json({ error: 'Invalid user ID.' });
    }

    if (targetId === req.user.id) {
      return res.status(400).json({ error: 'You cannot delete your own account.' });
    }

    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ?',
      [targetId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    return res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
