import { Router } from 'express'

const router = Router()

router.get('/verifications', (req, res) => {
	return res.json({ pending: [] })
})

router.put('/verify/:id', (req, res) => {
	return res.json({ id: req.params.id, status: 'verified' })
})

export default router
