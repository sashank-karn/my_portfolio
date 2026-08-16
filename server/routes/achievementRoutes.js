import { Router } from 'express'
import {
  createAchievement,
  deleteAchievement,
  getAchievements,
  updateAchievement
} from '../controllers/achievementController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router
  .route('/')
  .get(asyncHandler(getAchievements))
  .post(asyncHandler(createAchievement))
router.route('/:id').put(asyncHandler(updateAchievement)).delete(asyncHandler(deleteAchievement))

export default router
