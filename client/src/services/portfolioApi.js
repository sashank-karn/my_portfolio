const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api'

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.message || 'Request failed')
  }

  return response.json()
}

const getProjects = async () => request('/projects')
const getSkills = async () => request('/skills')
const getExperience = async () => request('/experience')
const getAchievements = async () => request('/achievements')

const sendContactMessage = async (payload) =>
  request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload)
  })

export {
  getProjects,
  getSkills,
  getExperience,
  getAchievements,
  sendContactMessage
}
