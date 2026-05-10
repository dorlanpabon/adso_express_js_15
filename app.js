const express = require('express')
const app = express()
const port = 3000
const cors = require('cors')
const mysql = require('mysql2/promise');

// Conexion a la base de datos
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'adso_express'
});

// Habilitar CORS para permitir solicitudes desde cualquier origen
app.use(cors("*"))
// Middleware para parsear el cuerpo de las solicitudes como JSON
app.use(express.json())

// Ruta de prueba para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.send("<h1>Welcome to the Login and Registration API</h1>")
})

// Ruta para manejar el inicio de sesión
app.post('/login', async (req, res) => {
  const { username, password } = req.body
  // Consulta a la base de datos para verificar las credenciales del usuario
  const query = await pool.query('SELECT * FROM user WHERE username = ? AND password = ?', [username, password])
  if (query[0].length === 0) {
    res.status(404).send({ message: 'Invalid username or password' })
  }
  res.send({ message: 'Login successful' })
})

// Ruta para manejar el registro de nuevos usuarios
app.post('/register', async (req, res) => {
  const { username, password } = req.body
  // Consulta a la base de datos para verificar si el nombre de usuario ya existe
  const query = await pool.query('SELECT * FROM user WHERE username = ?', [username])
  if (query[0].length > 0) {
    res.status(409).send({ message: 'Username already exists' })
  }
  // Insertar el nuevo usuario en la base de datos
  await pool.query('INSERT INTO user (username, password) VALUES (?, ?)', [username, password])
  res.status(201).send({ message: 'Registration successful' })
})

// Ruta para consultar todos los usuarios registrados
app.get('/users', async (req, res) => {
  const query = await pool.query('SELECT * FROM user')
  res.send(query[0])
})

// Ruta para eliminar un usuario por su ID
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params
  await pool.query('DELETE FROM user WHERE id = ?', [id])
  res.send({ message: 'User deleted successfully' })
})

// Iniciar el servidor en el puerto especificado
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})