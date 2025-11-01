import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config({ path: new URL('../.env', import.meta.url).pathname })

const migrate = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    })
    console.log('Connected to MongoDB')

    const db = mongoose.connection.db
    const collection = db.collection('students')

    const result = await collection.updateMany(
      { category: { $exists: true } },
      [
        {
          $set: {
            branch: '$category',
          },
        },
        {
          $unset: 'category',
        },
      ]
    )

    console.log(`Migrated ${result.modifiedCount || result.nModified || 0} documents`)
    process.exit(0)
  } catch (err) {
    console.error('Migration failed:', err.message)
    process.exit(1)
  }
}

migrate()
