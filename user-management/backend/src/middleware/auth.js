import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

// Stores logged-out JWTs in memory until they expire.
const revokedTokens = new Map();

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in .env');
  }
  return secret;
}

export function revokeToken(token) {
  const decoded = jwt.decode(token);
  const expiresAt = decoded?.exp ? decoded.exp * 1000 : Date.now() + 24 * 60 * 60 * 1000;
  revokedTokens.set(token, expiresAt);

  // Clean up expired entries so the map stays small.
  const now = Date.now();
  for (const [storedToken, exp] of revokedTokens.entries()) {
    if (exp <= now) {
      revokedTokens.delete(storedToken);
    }
  }
}

export async function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Missing Bearer token.' });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Empty token.' });
  }

  if (revokedTokens.has(token)) {
    return res.status(401).json({ error: 'Session has been logged out. Please login again.' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());

    // Fetch current user & role from DB so role changes or deletions take effect immediately.
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [decoded.id]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'User account no longer exists.' });
    }

    req.user = rows[0];
    req.token = token;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden: admin access required.' });
  }
  return next();
}

export function requireAdminOrSelf(req, res, next) {
  const targetId = Number(req.params.id);
  if (!Number.isInteger(targetId) || targetId <= 0) {
    return res.status(400).json({ error: 'Invalid user ID.' });
  }

  if (req.user?.role === 'admin' || req.user?.id === targetId) {
    req.targetUserId = targetId;
    return next();
  }

  return res.status(403).json({
    error: 'Forbidden: you can only view or edit your own profile.',
  });
}
