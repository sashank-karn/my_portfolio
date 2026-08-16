import { Router } from 'express'
import {
  createMessage,
  getMessages,
  updateMessageStatus
} from '../controllers/contactController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.route('/').get(asyncHandler(getMessages)).post(asyncHandler(createMessage))
router.route('/:id/status').patch(asyncHandler(updateMessageStatus))

export default router
