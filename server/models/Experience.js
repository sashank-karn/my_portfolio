import mongoose from 'mongoose'

const experienceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    organization: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ['education', 'experience'],
      required: true
    },
    startYear: {
      type: Number,
      default: null
    },
    endYear: {
      type: Number,
      default: null
    },
    details: {
      type: [String],
      default: []
    },
    isCurrent: {
      type: Boolean,
      default: false
    },
    displayOrder: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
)

const Experience = mongoose.model('Experience', experienceSchema)

export default Experience
