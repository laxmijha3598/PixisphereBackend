import dotenv from 'dotenv'
import http from 'http'
import app from './app.js'
import { connectDB } from './config/db.js'
import { logger } from './utils/logger.js'

dotenv.config()

const PORT = process.env.PORT || 4000

async function start() {
	await connectDB()
	const server = http.createServer(app)
	server.listen(PORT, () => {
		logger.info(`Server listening on port ${PORT}`)
	})
}

start().catch((err) => {
	console.error(err)
	process.exit(1)
})
