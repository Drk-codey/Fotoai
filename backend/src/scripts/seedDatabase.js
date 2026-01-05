import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Template from '../models/Template.js'
import { connectDB } from '../config/database.js'

dotenv.config()

// Sample templates with placeholder images from Unsplash
const templates = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1024&h=1024&fit=crop',
    prompt: 'Professional headshot of a person in business attire, studio lighting, high quality',
    category: 'Professional Portraits',
    style: 'photorealistic',
    resolution: '1024x1024',
    tags: ['professional', 'business', 'portrait'],
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1024&h=1024&fit=crop',
    prompt: 'Fantasy character portrait with magical elements, vibrant colors, detailed',
    category: 'Fantasy Avatars',
    style: 'artistic',
    resolution: '1024x1024',
    tags: ['fantasy', 'magic', 'character'],
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1024&h=1024&fit=crop',
    prompt: 'Person standing on a mountain peak at sunset, dramatic landscape, cinematic',
    category: 'Travel Scenes',
    style: 'photorealistic',
    resolution: '1024x1024',
    tags: ['travel', 'mountain', 'adventure'],
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1024&h=1024&fit=crop',
    prompt: 'Athletic person in fitness pose, gym setting, dynamic lighting',
    category: 'Fitness Poses',
    style: 'photorealistic',
    resolution: '1024x1024',
    tags: ['fitness', 'athletic', 'gym'],
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=1024&h=1024&fit=crop',
    prompt: 'Artistic portrait with creative composition, unique style, artistic',
    category: 'Artistic Styles',
    style: 'artistic',
    resolution: '1024x1024',
    tags: ['artistic', 'creative', 'unique'],
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1024&h=1024&fit=crop',
    prompt: 'Casual portrait in natural setting, soft lighting, friendly expression',
    category: 'Casual Portraits',
    style: 'realistic',
    resolution: '1024x1024',
    tags: ['casual', 'natural', 'portrait'],
  },
]

// Generate more templates by varying the prompts
const generateMoreTemplates = () => {
  const categories = [
    'Professional Portraits',
    'Fantasy Avatars',
    'Travel Scenes',
    'Fitness Poses',
    'Artistic Styles',
    'Casual Portraits',
  ]
  
  const styles = ['realistic', 'cartoon', 'artistic', 'photorealistic']
  const basePrompts = [
    'Portrait of a person',
    'Character in a scene',
    'Person in an environment',
    'Stylized portrait',
    'Creative composition',
  ]

  const additionalTemplates = []
  
  for (let i = 0; i < 100; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)]
    const style = styles[Math.floor(Math.random() * styles.length)]
    const basePrompt = basePrompts[Math.floor(Math.random() * basePrompts.length)]
    
    // Use Unsplash Source API for random images
    const imageUrl = `https://source.unsplash.com/1024x1024/?portrait,${category.toLowerCase().replace(/\s+/g, ',')}&sig=${i}`
    
    additionalTemplates.push({
      imageUrl,
      prompt: `${basePrompt} in ${category.toLowerCase()}, ${style} style, high quality`,
      category,
      style,
      resolution: '1024x1024',
      tags: [category.toLowerCase(), style],
      popularity: Math.floor(Math.random() * 100),
    })
  }
  
  return additionalTemplates
}

const seedDatabase = async () => {
  try {
    await connectDB()
    
    // Clear existing templates
    await Template.deleteMany({})
    console.log('Cleared existing templates')
    
    // Add initial templates
    await Template.insertMany(templates)
    console.log(`Inserted ${templates.length} initial templates`)
    
    // Generate and add more templates
    const moreTemplates = generateMoreTemplates()
    await Template.insertMany(moreTemplates)
    console.log(`Inserted ${moreTemplates.length} additional templates`)
    
    console.log('Database seeded successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()

