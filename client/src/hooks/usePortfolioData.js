import { useEffect, useMemo, useState } from 'react'
import { fallbackData } from '../data/portfolioConfig'
import {
  getAchievements,
  getExperience,
  getProjects,
  getSkills
} from '../services/portfolioApi'

function usePortfolioData() {
  const [projects, setProjects] = useState(fallbackData.projects)
  const [skills, setSkills] = useState(fallbackData.skills)
  const [experience, setExperience] = useState(fallbackData.experience)
  const [achievements, setAchievements] = useState(fallbackData.achievements)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectRes, skillRes, experienceRes, achievementRes] = await Promise.all([
          getProjects(),
          getSkills(),
          getExperience(),
          getAchievements()
        ])

        setProjects(projectRes.data || [])
        setSkills(skillRes.data || [])
        setExperience(experienceRes.data || [])
        setAchievements(achievementRes.data || [])
      } catch (apiError) {
        setError(apiError.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  return useMemo(
    () => ({
      projects,
      skills,
      experience,
      achievements,
      isLoading,
      error
    }),
    [projects, skills, experience, achievements, isLoading, error]
  )
}

export default usePortfolioData
