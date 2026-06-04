import { Router } from 'express'
import { ProductController } from '../adapters/controllers/ProductController'

export default function (controller: ProductController) {
  const r = Router()
  r.post('/', controller.create)
  r.get('/', controller.list)
  r.get('/:id', controller.get)
  r.put('/:id', controller.update)
  r.delete('/:id', controller.remove)
  return r
}
