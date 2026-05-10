function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).send({ message: 'Unauthorized' })
  }

  return next()
}

module.exports = requireAuth
