import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { errorHandler, notFound } from './middlewares/error.js'
import authRoutes from './routes/auth.routes.js'
import partnerRoutes from './routes/partner.routes.js'
import adminRoutes from './routes/admin.routes.js'
import inquiryRoutes from './routes/inquiry.routes.js'
import portfolioRoutes from './routes/portfolio.routes.js'

dotenv.config()

const app = express()

app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

const limiter = rateLimit({
	windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
	max: Number(process.env.RATE_LIMIT_MAX || 100)
})
app.use('/api', limiter)

app.get('/health', (req, res) => {
	res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/partner', partnerRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/inquiry', inquiryRoutes)
app.use('/api/portfolio', portfolioRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
