import express from 'express'
import cors from 'cors'

import { InMemoryUserRepository } from './adapters/repositories/InMemoryUserRepository'
import { InMemoryProductRepository } from './adapters/repositories/InMemoryProductRepository'
import { UserController } from './adapters/controllers/UserController'
import { ProductController } from './adapters/controllers/ProductController'
import userRoutes from './routes/userRoutes'
import productRoutes from './routes/productRoutes'
import { seedSampleData } from './data/sampleData'

const app = express()
app.use(cors())
app.use(express.json())

// Repositories (adapters)
const userRepo = new InMemoryUserRepository()
const productRepo = new InMemoryProductRepository()

// Seed sample data
seedSampleData(userRepo, productRepo)

// Controllers
const userController = new UserController(userRepo)
const productController = new ProductController(productRepo)

app.use('/api/users', userRoutes(userController))
app.use('/api/products', productRoutes(productController))

app.get('/', (_req, res) => res.json({ ok: true }))

export default app
