import { Router } from 'express'

const router = Router()

router.post('/', (req, res) => {
	return res.json({ message: 'portfolio item added' })
})

export default router
