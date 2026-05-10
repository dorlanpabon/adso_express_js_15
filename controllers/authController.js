const pool = require('../db/pool')

async function login(req, res) {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).send({ message: 'Username and password are required' })
  }

  const [rows] = await pool.query(
    'SELECT id, username FROM user WHERE username = ? AND password = ?',
    [username, password]
  )

  if (rows.length === 0) {
    return res.status(401).send({ message: 'Invalid username or password' })
  }

  req.session.userId = rows[0].id
  return res.send({ message: 'Login successful', user: rows[0] })
}

async function logout(req, res) {
  if (!req.session) {
    return res.send({ message: 'Logged out' })
  }

  req.session.destroy(() => {
    res.clearCookie('connect.sid')
    return res.send({ message: 'Logged out' })
  })
}

async function register(req, res) {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).send({ message: 'Username and password are required' })
  }

  const [existing] = await pool.query('SELECT id FROM user WHERE username = ?', [username])
  if (existing.length > 0) {
    return res.status(409).send({ message: 'Username already exists' })
  }

  const [result] = await pool.query(
    'INSERT INTO user (username, password) VALUES (?, ?)',
    [username, password]
  )

  return res.status(201).send({
    message: 'Registration successful',
    user: { id: result.insertId, username }
  })
}

module.exports = {
  login,
  logout,
  register
}
