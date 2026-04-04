const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

function createToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: '7d',
  });
}

exports.register = async (req, res) => {
  const { name, email, password, workCategory, platform } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Name, email and password are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users (name, email, password, work_category, platform)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, email, work_category AS "workCategory", platform, risk_level AS "riskLevel";
    `;
    const values = [name, email, hashedPassword, workCategory || 'delivery', platform || 'Amazon'];
    const { rows } = await pool.query(query, values);
    const user = rows[0];
    const token = createToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ msg: 'Email is already registered' });
    }
    console.error(err);
    res.status(500).json({ msg: 'Registration failed' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ msg: 'Email and password are required' });
  }

  try {
    const { rows } = await pool.query('SELECT id, name, email, password, work_category AS "workCategory", platform, risk_level AS "riskLevel" FROM users WHERE email = $1', [email]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ msg: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: 'Invalid credentials' });
    }

    const token = createToken(user);
    delete user.password;
    res.json({ user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Login failed' });
  }
};
