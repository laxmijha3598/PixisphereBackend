import { Router } from 'express'

const router = Router()

router.get('/leads', (req, res) => {
	return res.json({ leads: [] })
})

router.post('/onboard', (req, res) => {
	return res.json({ status: 'submitted' })
})

export default router
