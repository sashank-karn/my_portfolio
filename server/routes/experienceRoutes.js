import { Router } from 'express'
import {
  createExperience,
  deleteExperience,
  getExperience,
  updateExperience
} from '../controllers/experienceController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.route('/').get(asyncHandler(getExperience)).post(asyncHandler(createExperience))
router.route('/:id').put(asyncHandler(updateExperience)).delete(asyncHandler(deleteExperience))

export default router
