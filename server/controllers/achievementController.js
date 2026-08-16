import Achievement from '../models/Achievement.js'

const getAchievements = async (req, res) => {
  const achievements = await Achievement.find().sort({ displayOrder: 1, createdAt: -1 })
  res.status(200).json({ success: true, data: achievements })
}

const createAchievement = async (req, res) => {
  const achievement = await Achievement.create(req.body)
  res.status(201).json({ success: true, data: achievement })
}

const updateAchievement = async (req, res) => {
  const achievement = await Achievement.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!achievement) {
    res.status(404)
    throw new Error('Achievement not found')
  }

  res.status(200).json({ success: true, data: achievement })
}

const deleteAchievement = async (req, res) => {
  const achievement = await Achievement.findByIdAndDelete(req.params.id)

  if (!achievement) {
    res.status(404)
    throw new Error('Achievement not found')
  }

  res.status(200).json({ success: true, message: 'Achievement deleted' })
}

export { getAchievements, createAchievement, updateAchievement, deleteAchievement }
