import { Request, Response } from 'express'
import { UserRepository } from '../../domain/ports/UserRepository'

export class UserController {
  constructor(private repo: UserRepository) {}

  create = async (req: Request, res: Response) => {
    try {
      const user = await this.repo.create(req.body)
      res.status(201).json(user)
    } catch (err: any) {
      if (err?.message === 'EMAIL_EXISTS') return res.status(409).json({ error: 'email must be unique' })
      res.status(500).json({ error: 'internal error' })
    }
  }

  list = async (_req: Request, res: Response) => {
    const all = await this.repo.findAll()
    res.json(all)
  }

  get = async (req: Request, res: Response) => {
    const u = await this.repo.findById(req.params.id)
    if (!u) return res.status(404).json({ error: 'not found' })
    res.json(u)
  }

  update = async (req: Request, res: Response) => {
    try {
      const u = await this.repo.update(req.params.id, req.body)
      if (!u) return res.status(404).json({ error: 'not found' })
      res.json(u)
    } catch (err: any) {
      if (err?.message === 'EMAIL_EXISTS') return res.status(409).json({ error: 'email must be unique' })
      res.status(500).json({ error: 'internal error' })
    }
  }

  remove = async (req: Request, res: Response) => {
    const ok = await this.repo.delete(req.params.id)
    res.status(ok ? 204 : 404).end()
  }
}
