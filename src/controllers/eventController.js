import { events } from '../models/eventModel.js'
import { v4 as uuidv4 } from 'uuid'

export const createEvent = (req, res) => {
  try {
    const { title, description, date, time } = req.body
    if (!title || !description || !date || !time)
      return res.status(400).json({ message: 'All fields required' })

    const newEvent = {
      id: uuidv4(),
      title,
      description,
      date,
      time,
      organizerId: req.user.id,
      participants: [],
    }
    events.push(newEvent)
    res.status(201).json({ message: 'Event created', event: newEvent })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

export const listEvents = (req, res) => {
  res.json({ events })
}

export const updateEvent = (req, res) => {
  try {
    const { id } = req.params
    const event = events.find((e) => e.id === id)
    if (!event) return res.status(404).json({ message: 'Event not found' })
    if (event.organizerId !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' })

    const { title, description, date, time } = req.body
    if (title) event.title = title
    if (description) event.description = description
    if (date) event.date = date
    if (time) event.time = time

    res.json({ message: 'Event updated', event })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

export const deleteEvent = (req, res) => {
  try {
    const { id } = req.params
    const idx = events.findIndex((e) => e.id === id)
    if (idx === -1) return res.status(404).json({ message: 'Event not found' })
    if (events[idx].organizerId !== req.user.id)
      return res.status(403).json({ message: 'Not allowed' })

    events.splice(idx, 1)
    res.json({ message: 'Event deleted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}
