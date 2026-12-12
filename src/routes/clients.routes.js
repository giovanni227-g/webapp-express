import { Router } from 'express'
import { destroy, index, show, store, update } from '../controller/clients.controller.js'
import { validateClient, validateClientUpdate } from '../middleware/clients.validation.js'
import { checkJwt, isOwner } from '../middleware/auth.js'

const router = Router()

router.get('/', index)

router.get('/:id', show)

router.post('/', checkJwt, isOwner, validateClient, store)

router.patch('/:id', checkJwt, isOwner, validateClientUpdate, update)

router.delete('/:id', checkJwt, isOwner, destroy)

export default router
