import express from 'express';
const router = express.Router();
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { findByUsername } from '../utils/db.js';
const JWT_SECRET = process.env.JWT_SECRET || 'family-secret';

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.sendStatus(400);
  }

  const user = findByUsername(username);
  if (!user) {
    return res.sendStatus(401);
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    return res.sendStatus(401);
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET
  );
  return res.status(200).json({ token });
});

export default router;
