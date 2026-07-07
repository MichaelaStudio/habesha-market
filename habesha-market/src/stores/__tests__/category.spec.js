import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../../services/category.service', () => ({
  categoryService: {
    getAll: vi.fn(),
    getById: vi.fn(),
  },
}))

import { categoryService } from '../../services/category.service'
import { useCategoryStore } from '../category'

describe('category store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('initializes with empty state', () => {
    const store = useCategoryStore()
    expect(store.categories).toEqual([])
    expect(store.loading).toBe(false)
  })

  it('fetches categories and toggles loading off afterwards', async () => {
    categoryService.getAll.mockResolvedValue([{ id: 1, name: 'Coffee' }])
    const store = useCategoryStore()
    await store.fetchCategories()
    expect(store.categories).toEqual([{ id: 1, name: 'Coffee' }])
    expect(store.loading).toBe(false)
  })

  it('resets loading even when fetching fails', async () => {
    categoryService.getAll.mockRejectedValue(new Error('fail'))
    const store = useCategoryStore()
    await expect(store.fetchCategories()).rejects.toThrow('fail')
    expect(store.loading).toBe(false)
  })
})
