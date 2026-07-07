import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('../api', () => ({
  apiGet: vi.fn(),
}))

import { apiGet } from '../api'
import { productService } from '../product.service'

describe('productService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getAll requests /products', () => {
    productService.getAll()
    expect(apiGet).toHaveBeenCalledWith('/products')
  })

  it('getById requests /products/:id', () => {
    productService.getById(42)
    expect(apiGet).toHaveBeenCalledWith('/products/42')
  })

  it('getByCategory requests /products with a category query', () => {
    productService.getByCategory('Coffee')
    expect(apiGet).toHaveBeenCalledWith('/products?category=Coffee')
  })
})
