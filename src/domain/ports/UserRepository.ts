import { User } from '../entities/User'

export interface UserRepository {
  create(user: Omit<User, 'id'>): Promise<User>
  findAll(): Promise<User[]>
  findById(id: string): Promise<User | null>
  update(id: string, user: Partial<Omit<User, 'id'>>): Promise<User | null>
  delete(id: string): Promise<boolean>
}
