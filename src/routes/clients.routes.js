import { Router } from 'express'
import { destroy, index, show, store, update } from '../controller/clients.controller.js'
import { validateClient, validateClientUpdate } from '../middleware/clients.validation.js'

const router = Router()

router.get('/', index)

router.get('/:id', show)

router.post('/', validateClient, store)

router.patch('/:id', validateClientUpdate, update)

router.delete('/:id', destroy)

export default router
