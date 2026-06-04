import { Request, Response } from 'express'
import { ProductRepository } from '../../domain/ports/ProductRepository'

export class ProductController {
  constructor(private repo: ProductRepository) {}

  create = async (req: Request, res: Response) => {
    const p = await this.repo.create(req.body)
    res.status(201).json(p)
  }

  list = async (_req: Request, res: Response) => {
    const all = await this.repo.findAll()
    res.json(all)
  }

  get = async (req: Request, res: Response) => {
    const p = await this.repo.findById(req.params.id)
    if (!p) return res.status(404).json({ error: 'not found' })
    res.json(p)
  }

  update = async (req: Request, res: Response) => {
    const p = await this.repo.update(req.params.id, req.body)
    if (!p) return res.status(404).json({ error: 'not found' })
    res.json(p)
  }

  remove = async (req: Request, res: Response) => {
    const ok = await this.repo.delete(req.params.id)
    res.status(ok ? 204 : 404).end()
  }
}
