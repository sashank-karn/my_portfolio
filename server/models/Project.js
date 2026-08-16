import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true
    },
    longDescription: {
      type: String,
      default: ''
    },
    technologies: {
      type: [String],
      default: []
    },
    keyFeatures: {
      type: [String],
      default: []
    },
    teamMembers: {
      type: [String],
      default: []
    },
    githubUrl: {
      type: String,
      default: ''
    },
    liveUrl: {
      type: String,
      default: ''
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

const Project = mongoose.model('Project', projectSchema)

export default Project
