const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send()
})

const users = [
  {
    id: 1,
    username: 'admin',
    password: '123'
  }
]

app.post('/login', (req, res) => {
  const { username, password } = req.body

  const user = users.find(user => user.username === username && user.password === password)
  if (!user) {
    res.status(404).send({ message: 'Invalid username or password' })
  }
  res.send({ message: 'Login successful' })
})

app.post('/register', (req, res) => {
  const { username, password } = req.body

  const user = users.find(user => user.username === username)
  if (user) {
    res.status(409).send({ message: 'Username already exists' })
  }
  users.push({ id: users.length + 1, username, password })
  res.status(201).send({ message: 'Registration successful' })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})