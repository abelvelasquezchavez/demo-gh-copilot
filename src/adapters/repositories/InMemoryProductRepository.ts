import { Product } from '../../domain/entities/Product'
import { ProductRepository } from '../../domain/ports/ProductRepository'
import { v4 as uuidv4 } from 'uuid'

export class InMemoryProductRepository implements ProductRepository {
  private items: Product[] = []

  async create(product: Omit<Product, 'id'>): Promise<Product> {
    const p: Product = { id: uuidv4(), ...product }
    this.items.push(p)
    return p
  }

  async findAll(): Promise<Product[]> {
    return [...this.items]
  }

  async findById(id: string): Promise<Product | null> {
    return this.items.find((i) => i.id === id) ?? null
  }

  async update(id: string, product: Partial<Omit<Product, 'id'>>): Promise<Product | null> {
    const idx = this.items.findIndex((i) => i.id === id)
    if (idx === -1) return null
    this.items[idx] = { ...this.items[idx], ...product }
    return this.items[idx]
  }

  async delete(id: string): Promise<boolean> {
    const before = this.items.length
    this.items = this.items.filter((i) => i.id !== id)
    return this.items.length < before
  }
}
