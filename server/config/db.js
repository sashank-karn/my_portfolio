import mongoose from 'mongoose'

const connectDB = async () => {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is not configured. Add it in server/.env')
  }

  await mongoose.connect(uri)
  console.log('MongoDB connected successfully')
}

export default connectDB
