const express = require('express')
const usersController = require('../controllers/usersController')
const requireAuth = require('../middleware/requireAuth')

const router = express.Router()

router.get('/', requireAuth, usersController.listUsers)
router.get('/:id', requireAuth, usersController.getUser)
router.put('/:id', requireAuth, usersController.updateUser)
router.delete('/:id', requireAuth, usersController.deleteUser)

module.exports = router
