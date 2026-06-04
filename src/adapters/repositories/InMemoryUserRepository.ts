import { User } from '../../domain/entities/User'
import { UserRepository } from '../../domain/ports/UserRepository'
import { v4 as uuidv4 } from 'uuid'

export class InMemoryUserRepository implements UserRepository {
  private items: User[] = []

  async create(user: Omit<User, 'id'>): Promise<User> {
    // check unique email
    if (this.items.some((i) => i.email === user.email)) {
      throw new Error('EMAIL_EXISTS')
    }

    const u: User = { id: uuidv4(), ...user }
    this.items.push(u)
    return u
  }

  async findAll(): Promise<User[]> {
    return [...this.items]
  }

  async findById(id: string): Promise<User | null> {
    return this.items.find((i) => i.id === id) ?? null
  }

  async update(id: string, user: Partial<Omit<User, 'id'>>): Promise<User | null> {
    const idx = this.items.findIndex((i) => i.id === id)
    if (idx === -1) return null
    // if updating email, ensure uniqueness
    if (user.email && this.items.some((i) => i.email === user.email && i.id !== id)) {
      throw new Error('EMAIL_EXISTS')
    }

    this.items[idx] = { ...this.items[idx], ...user }
    return this.items[idx]
  }

  async delete(id: string): Promise<boolean> {
    const before = this.items.length
    this.items = this.items.filter((i) => i.id !== id)
    return this.items.length < before
  }
}
