import dotenv from 'dotenv'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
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

const seedWorkers = async () => {
  try {
    await connect()
    const workers = []
    for (let i = 1; i <= 10; i++) {
      const name = `Worker ${i}`
      const email = `worker${i}@example.com`
      const password = `Worker@${100 + i}`
      workers.push({ name, email, password, isStaff: true })
    }

    for (const w of workers) {
      const exists = await User.findOne({ email: w.email })
      if (exists) {
        if (!exists.isStaff) {
          exists.isStaff = true
          await exists.save()
          console.log(`Promoted to staff: ${exists.email}`)
        } else {
          console.log(`Already staff: ${exists.email}`)
        }
        continue
      }
      await User.create(w)
      console.log(`Created staff user: ${w.email}`)
    }
    process.exit(0)
  } catch (err) {
    console.error('Seeding workers failed:', err.message)
    process.exit(1)
  }
}

seedWorkers()




