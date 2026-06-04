import { Product } from '../domain/entities/Product'
import { ProductRepository } from '../domain/ports/ProductRepository'

export function makeProductUseCases(repo: ProductRepository) {
  return {
    create: (p: Omit<Product, 'id'>) => repo.create(p),
    list: () => repo.findAll(),
    get: (id: string) => repo.findById(id),
    update: (id: string, p: Partial<Omit<Product, 'id'>>) => repo.update(id, p),
    remove: (id: string) => repo.delete(id)
  }
}
