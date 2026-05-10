const express = require('express')
const cors = require('cors')
const session = require('express-session')

const authRoutes = require('./routes/auth')
const userRoutes = require('./routes/users')

const app = express()
const port = 3000

app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(
  session({
    secret: 'change-this-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60
    }
  })
)

app.get('/', (req, res) => {
  res.send('<h1>Welcome to the Login and Registration API</h1>')
})

app.use('/auth', authRoutes)
app.use('/users', userRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})