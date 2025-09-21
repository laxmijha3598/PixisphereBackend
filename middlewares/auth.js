import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export async function authenticate(req, res, next) {
	try {
		const authHeader = req.headers.authorization || ''
		const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null
		if (!token) return res.status(401).json({ message: 'Unauthorized' })
		const payload = jwt.verify(token, process.env.JWT_SECRET)
		const user = await User.findById(payload.sub)
		if (!user) return res.status(401).json({ message: 'Unauthorized' })
		req.user = user
		next()
	} catch (err) {
		return res.status(401).json({ message: 'Invalid token' })
	}
}

export function authorize(...allowedRoles) {
	return (req, res, next) => {
		if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
		if (!allowedRoles.includes(req.user.role)) {
			return res.status(403).json({ message: 'Forbidden' })
		}
		next()
	}
}
