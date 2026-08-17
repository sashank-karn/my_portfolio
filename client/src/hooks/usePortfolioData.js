import { useMemo } from 'react'
import { achievements, experience, projects, skills } from '../data/portfolioData'

function usePortfolioData() {
  return useMemo(
    () => ({
      projects,
      skills,
      experience,
      achievements,
      isLoading: false,
      error: ''
    }),
    []
  )
}

export default usePortfolioData
