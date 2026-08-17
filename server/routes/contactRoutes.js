import { Router } from 'express'
import { createMessage } from '../controllers/contactController.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.route('/').post(asyncHandler(createMessage))

export default router
