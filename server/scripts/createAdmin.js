import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from '../models/user.js'

dotenv.config({ path: new URL('../.env', import.meta.url).pathname })

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    })
    console.log('Connected to MongoDB')
  } catch (err) {
    console.error('Mongo connection error:', err.message)
    process.exit(1)
  }
}

const createOrPromoteAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || 'admin@example.com'
  const name = process.env.ADMIN_NAME || 'Administrator'
  const password = process.env.ADMIN_PASSWORD || 'Admin@123'

  try {
    await connect()

    let user = await User.findOne({ email })
    if (!user) {
      user = await User.create({ name, email, password, isAdmin: true })
      console.log(`Created admin user: ${email}`)
    } else if (!user.isAdmin) {
      user.isAdmin = true
      await user.save()
      console.log(`Promoted existing user to admin: ${email}`)
    } else {
      console.log(`User already admin: ${email}`)
    }
    process.exit(0)
  } catch (err) {
    console.error('Failed to create/promote admin:', err.message)
    process.exit(1)
  }
}

createOrPromoteAdmin()


