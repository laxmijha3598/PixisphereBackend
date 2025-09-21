import { Router } from 'express'

const router = Router()

router.post('/', (req, res) => {
	return res.json({ message: 'inquiry created' })
})

export default router
