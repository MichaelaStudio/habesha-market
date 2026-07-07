import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../../services/product.service', () => ({
  productService: {
    getAll: vi.fn(),
    getById: vi.fn(),
    getByCategory: vi.fn(),
  },
}))

import { productService } from '../../services/product.service'
import { useProductStore } from '../product'

describe('product store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('initializes with empty state', () => {
    const store = useProductStore()
    expect(store.products).toEqual([])
    expect(store.selectedProduct).toBeNull()
    expect(store.loading).toBe(false)
  })

  it('fetches all products and toggles loading off afterwards', async () => {
    productService.getAll.mockResolvedValue([{ id: 1 }])
    const store = useProductStore()
    await store.fetchProducts()
    expect(store.products).toEqual([{ id: 1 }])
    expect(store.loading).toBe(false)
  })

  it('resets loading even when fetching fails', async () => {
    productService.getAll.mockRejectedValue(new Error('boom'))
    const store = useProductStore()
    await expect(store.fetchProducts()).rejects.toThrow('boom')
    expect(store.loading).toBe(false)
  })

  it('fetches a product by id into selectedProduct', async () => {
    productService.getById.mockResolvedValue({ id: 7 })
    const store = useProductStore()
    await store.fetchProductById(7)
    expect(productService.getById).toHaveBeenCalledWith(7)
    expect(store.selectedProduct).toEqual({ id: 7 })
  })
})
