import { Router } from 'express'
import {
  createSkillCategory,
  deleteSkillCategory,
  getSkills,
  updateSkillCategory
} from '../controllers/skillController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.route('/').get(asyncHandler(getSkills)).post(asyncHandler(createSkillCategory))
router.route('/:id').put(asyncHandler(updateSkillCategory)).delete(asyncHandler(deleteSkillCategory))

export default router
