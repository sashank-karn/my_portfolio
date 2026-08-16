import Experience from '../models/Experience.js'

const getExperience = async (req, res) => {
  const experience = await Experience.find().sort({ displayOrder: 1, startYear: -1 })
  res.status(200).json({ success: true, data: experience })
}

const createExperience = async (req, res) => {
  const experience = await Experience.create(req.body)
  res.status(201).json({ success: true, data: experience })
}

const updateExperience = async (req, res) => {
  const experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!experience) {
    res.status(404)
    throw new Error('Experience entry not found')
  }

  res.status(200).json({ success: true, data: experience })
}

const deleteExperience = async (req, res) => {
  const experience = await Experience.findByIdAndDelete(req.params.id)

  if (!experience) {
    res.status(404)
    throw new Error('Experience entry not found')
  }

  res.status(200).json({ success: true, message: 'Experience entry deleted' })
}

export { getExperience, createExperience, updateExperience, deleteExperience }
