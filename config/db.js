import mongoose from 'mongoose'
import { logger } from '../utils/logger.js'

export async function connectDB() {
	try {
		// Read from environment or fallback to local
		const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pixisphere'

		if (!uri || typeof uri !== 'string') {
			throw new Error('MONGO_URI not set or invalid')
		}

		mongoose.set('strictQuery', true)
		await mongoose.connect(uri)

		logger.info('✅ MongoDB connected')
	} catch (error) {
		logger.error(`❌ MongoDB connection error: ${error.message}`)
		process.exit(1) // exit if db not connected
	}
}
