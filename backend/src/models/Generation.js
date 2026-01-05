import mongoose from 'mongoose'

const generationSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template',
    required: true,
  },
  originalImageUrl: {
    type: String,
    required: true,
  },
  generatedImageUrl: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending',
  },
  metadata: {
    prompt: String,
    model: String,
    processingTime: Number,
  },
}, {
  timestamps: true,
})

export default mongoose.model('Generation', generationSchema)

