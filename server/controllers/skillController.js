import SkillCategory from '../models/SkillCategory.js'

const getSkills = async (req, res) => {
  const skills = await SkillCategory.find().sort({ category: 1 })
  res.status(200).json({ success: true, data: skills })
}

const createSkillCategory = async (req, res) => {
  const skillCategory = await SkillCategory.create(req.body)
  res.status(201).json({ success: true, data: skillCategory })
}

const updateSkillCategory = async (req, res) => {
  const skillCategory = await SkillCategory.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  })

  if (!skillCategory) {
    res.status(404)
    throw new Error('Skill category not found')
  }

  res.status(200).json({ success: true, data: skillCategory })
}

const deleteSkillCategory = async (req, res) => {
  const skillCategory = await SkillCategory.findByIdAndDelete(req.params.id)

  if (!skillCategory) {
    res.status(404)
    throw new Error('Skill category not found')
  }

  res.status(200).json({ success: true, message: 'Skill category deleted' })
}

export { getSkills, createSkillCategory, updateSkillCategory, deleteSkillCategory }
