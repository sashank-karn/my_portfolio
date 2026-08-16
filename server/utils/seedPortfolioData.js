import Achievement from '../models/Achievement.js'
import Experience from '../models/Experience.js'
import Project from '../models/Project.js'
import SkillCategory from '../models/SkillCategory.js'
import { achievements, experiences, projects, skillCategories } from '../data/portfolioSeed.js'

const seedCollectionIfEmpty = async (Model, data) => {
  const count = await Model.countDocuments()
  if (count === 0) {
    await Model.insertMany(data)
  }
}

const seedPortfolioData = async () => {
  await seedCollectionIfEmpty(Project, projects)
  await seedCollectionIfEmpty(SkillCategory, skillCategories)
  await seedCollectionIfEmpty(Experience, experiences)
  await seedCollectionIfEmpty(Achievement, achievements)
}

export default seedPortfolioData
