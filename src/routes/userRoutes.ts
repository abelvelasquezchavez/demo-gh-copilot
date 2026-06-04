import { Router } from 'express'
import { UserController } from '../adapters/controllers/UserController'

export default function (controller: UserController) {
  const r = Router()
  r.post('/', controller.create)
  r.get('/', controller.list)
  r.get('/:id', controller.get)
  r.put('/:id', controller.update)
  r.delete('/:id', controller.remove)
  return r
}
