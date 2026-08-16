import mongoose from 'mongoose'

const skillCategorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    items: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
)

const SkillCategory = mongoose.model('SkillCategory', skillCategorySchema)

export default SkillCategory
