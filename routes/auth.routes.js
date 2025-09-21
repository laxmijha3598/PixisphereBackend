import { Router } from 'express'

const router = Router()

router.post('/signup', (req, res) => {
	return res.json({ message: 'signup placeholder' })
})

router.post('/login', (req, res) => {
	return res.json({ token: 'placeholder' })
})

export default router
