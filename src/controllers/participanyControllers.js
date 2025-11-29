// controllers/participantController.js
import { events } from '../models/eventModel.js'
import { users } from '../models/userModel.js'
import sendEmail from '../utils/email.js'

export const registerForEvent = async (req, res) => {
  try {
    const eventId = req.params.id
    const event = events.find((e) => e.id === eventId)
    if (!event) return res.status(404).json({ message: 'Event not found' })

    if (event.organizerId === req.user.id)
      return res.status(400).json({ message: 'Organizer cannot register' })
    if (event.participants.includes(req.user.id))
      return res.status(400).json({ message: 'Already registered' })

    event.participants.push(req.user.id)

    const user = users.find((u) => u.id === req.user.id)
    try {
      await sendEmail({
        to: user.email,
        subject: `Registered: ${event.title}`,
        text: `Hi ${user.name}, you are registered for ${event.title} on ${event.date} at ${event.time}.`,
      })
    } catch (e) {
      console.error('Email failed (dev fallback)', e)
    }

    res.json({ message: 'Registered for event', event })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}
