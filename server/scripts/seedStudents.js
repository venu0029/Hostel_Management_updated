import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Student from '../models/student.js'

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

const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)]
const pad = (num, size) => String(num).padStart(size, '0')

const generateStudents = (count) => {
  const branches = ['CSE', 'ECE', 'EEE', 'ME', 'CE', 'IT']
  const cities = ['Hyderabad', 'Mumbai', 'Chennai', 'Bengaluru', 'Pune', 'Delhi']
  const statuses = ['active', 'inactive']
  const blocks = ['A', 'B', 'C', 'D']

  const list = []
  for (let i = 1; i <= count; i++) {
    const firstName = `Student${pad(i, 2)}`
    const lastName = `Demo`
    const name = `${firstName} ${lastName}`
    const contact = Number(`9${pad(700000000 + i, 9)}`.slice(0, 10))
    const fatherContact = Number(`8${pad(600000000 + i, 9)}`.slice(0, 10))
    const roomNo = `${Math.ceil(i / 2)}`
    const blockNo = randomChoice(blocks)

    list.push({
      name,
      address: `${pad(i, 2)} Example Street, Area ${Math.ceil(i / 5)}`,
      branch: randomChoice(branches),
      city: randomChoice(cities),
      contact,
      fatherContact,
      image: '/images/sample.jpg',
      roomNo,
      blockNo,
      status: randomChoice(statuses),
    })
  }
  return list
}

const seed = async () => {
  try {
    await connect()
    // Drop the collection to remove any stale unique indexes from older schemas
    try {
      await Student.collection.drop()
      console.log('Dropped existing students collection')
    } catch (e) {
      if (e && /ns not found/i.test(e.message)) {
        console.log('Students collection not found, continuing')
      } else if (e) {
        console.log('Skipping collection drop:', e.message)
      }
    }
    const docs = generateStudents(50)
    await Student.insertMany(docs)
    console.log(`Inserted ${docs.length} students`)
    process.exit(0)
  } catch (err) {
    console.error('Seeding failed:', err.message)
    process.exit(1)
  }
}

seed()


