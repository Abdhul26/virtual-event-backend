import jwt from 'jsonwebtoken'
import { users } from '../models/userModel.js'
import dotenv from 'dotenv'
dotenv.config()

export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer '))
    return res.status(401).json({ message: 'No token' })

  const token = header.split(' ')[1]
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = users.find((u) => u.id === decoded.id)
    if (!user) return res.status(401).json({ message: 'User not found' })
    req.user = {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
    }
    next()
  } catch (e) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

export const checkRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Not authenticated' })
  if (req.user.role !== role)
    return res.status(403).json({ message: 'Forbidden: insufficient role' })
  next()
}
