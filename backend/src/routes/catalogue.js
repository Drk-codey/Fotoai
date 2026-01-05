import express from 'express'
import Template from '../models/Template.js'

const router = express.Router()

// Get all templates with pagination and filters
router.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = 20
    const skip = (page - 1) * limit

    const filter = {}
    if (req.query.category) {
      filter.category = req.query.category
    }
    if (req.query.search) {
      filter.$or = [
        { prompt: { $regex: req.query.search, $options: 'i' } },
        { category: { $regex: req.query.search, $options: 'i' } },
        { tags: { $in: [new RegExp(req.query.search, 'i')] } },
      ]
    }

    const templates = await Template.find(filter)
      .sort({ popularity: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const total = await Template.countDocuments(filter)
    const totalPages = Math.ceil(total / limit)

    res.json({
      templates,
      currentPage: page,
      totalPages,
      total,
    })
  } catch (error) {
    next(error)
  }
})

// Get single template by ID
router.get('/:id', async (req, res, next) => {
  try {
    const template = await Template.findById(req.params.id)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }
    res.json(template)
  } catch (error) {
    next(error)
  }
})

export default router

