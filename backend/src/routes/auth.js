import express from 'express'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// Verify token endpoint
router.get('/verify', authenticate, (req, res) => {
  res.json({ 
    valid: true, 
    user: {
      uid: req.user.uid,
      email: req.user.email,
    },
  })
})

export default router

