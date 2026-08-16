import { Router } from 'express'
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject
} from '../controllers/projectController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.route('/').get(asyncHandler(getProjects)).post(asyncHandler(createProject))
router.route('/:id').put(asyncHandler(updateProject)).delete(asyncHandler(deleteProject))

export default router
