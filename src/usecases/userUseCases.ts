import { User } from '../domain/entities/User'
import { UserRepository } from '../domain/ports/UserRepository'

export function makeUserUseCases(repo: UserRepository) {
  return {
    create: (u: Omit<User, 'id'>) => repo.create(u),
    list: () => repo.findAll(),
    get: (id: string) => repo.findById(id),
    update: (id: string, u: Partial<Omit<User, 'id'>>) => repo.update(id, u),
    remove: (id: string) => repo.delete(id)
  }
}
