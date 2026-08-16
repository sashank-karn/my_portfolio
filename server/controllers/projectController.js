import Project from '../models/Project.js'

const getProjects = async (req, res) => {
  const projects = await Project.find().sort({ isFeatured: -1, createdAt: -1 })
  res.status(200).json({ success: true, data: projects })
}

const createProject = async (req, res) => {
  const project = await Project.create(req.body)
  res.status(201).json({ success: true, data: project })
}

const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!project) {
    res.status(404)
    throw new Error('Project not found')
  }

  res.status(200).json({ success: true, data: project })
}

const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id)

  if (!project) {
    res.status(404)
    throw new Error('Project not found')
  }

  res.status(200).json({ success: true, message: 'Project deleted' })
}

export { getProjects, createProject, updateProject, deleteProject }
