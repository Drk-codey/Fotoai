import mongoose from 'mongoose'

const templateSchema = new mongoose.Schema({
  imageUrl: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Professional Portraits',
      'Fantasy Avatars',
      'Travel Scenes',
      'Fitness Poses',
      'Artistic Styles',
      'Casual Portraits',
    ],
  },
  style: {
    type: String,
    required: true,
    enum: ['realistic', 'cartoon', 'artistic', 'photorealistic'],
  },
  resolution: {
    type: String,
    default: '1024x1024',
  },
  popularity: {
    type: Number,
    default: 0,
  },
  tags: [String],
}, {
  timestamps: true,
})

export default mongoose.model('Template', templateSchema)

