import dotenv from 'dotenv'
import app from './app.js'
import connectDB from './config/db.js'
import seedPortfolioData from './utils/seedPortfolioData.js'

dotenv.config()

const PORT = process.env.PORT || 5000

const startServer = async () => {
  await connectDB()
  await seedPortfolioData()

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start server:', error.message)
  process.exit(1)
})
