const pool = require('../db/pool')

async function listUsers(req, res) {
  const [rows] = await pool.query('SELECT id, username FROM user')
  return res.send(rows)
}

async function getUser(req, res) {
  const { id } = req.params
  const [rows] = await pool.query('SELECT id, username FROM user WHERE id = ?', [id])

  if (rows.length === 0) {
    return res.status(404).send({ message: 'User not found' })
  }

  return res.send(rows[0])
}

async function updateUser(req, res) {
  const { id } = req.params
  const { username, password } = req.body

  if (!username && !password) {
    return res.status(400).send({ message: 'Nothing to update' })
  }

  if (username) {
    await pool.query('UPDATE user SET username = ? WHERE id = ?', [username, id])
  }

  if (password) {
    await pool.query('UPDATE user SET password = ? WHERE id = ?', [password, id])
  }

  return res.send({ message: 'User updated successfully' })
}

async function deleteUser(req, res) {
  const { id } = req.params
  const [result] = await pool.query('DELETE FROM user WHERE id = ?', [id])

  if (result.affectedRows === 0) {
    return res.status(404).send({ message: 'User not found' })
  }

  return res.send({ message: 'User deleted successfully' })
}

module.exports = {
  listUsers,
  getUser,
  updateUser,
  deleteUser
}
