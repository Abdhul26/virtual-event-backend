import express from 'express'
import {
  createEvent,
  listEvents,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController.js'
import { verifyToken, checkRole } from '../middleware/authMiddleware.js'
import { registerForEvent } from '../controllers/participantController.js'

const router = express.Router()

router.get('/', verifyToken, listEvents) // auth required to view events
router.post('/', verifyToken, checkRole('organizer'), createEvent)
router.put('/:id', verifyToken, checkRole('organizer'), updateEvent)
router.delete('/:id', verifyToken, checkRole('organizer'), deleteEvent)

// participant registration endpoint (attendee)
router.post('/:id/register', verifyToken, registerForEvent)

export default router
