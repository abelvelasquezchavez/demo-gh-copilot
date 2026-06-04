import { InMemoryUserRepository } from '../adapters/repositories/InMemoryUserRepository'
import { InMemoryProductRepository } from '../adapters/repositories/InMemoryProductRepository'

export async function seedSampleData(userRepo: InMemoryUserRepository, productRepo: InMemoryProductRepository) {
  // Users
  await userRepo.create({ name: 'Alice', email: 'alice@example.com' })
  await userRepo.create({ name: 'Bob', email: 'bob@example.com' })

  // Products
  await productRepo.create({ name: 'Laptop', price: 1200, description: 'Powerful laptop' })
  await productRepo.create({ name: 'Mouse', price: 25, description: 'Wireless mouse' })
}
