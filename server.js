import express from 'express'
import userRoutes from './routes/userRoutes.js'
import eventRoutes from './routes/eventRoutes.js'

const app = express()
app.use(express.json())

app.use('/users', userRoutes)
app.use('/events', eventRoutes)

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})
