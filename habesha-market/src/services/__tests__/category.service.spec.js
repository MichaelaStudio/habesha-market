import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('../api', () => ({
  apiGet: vi.fn(),
}))

import { apiGet } from '../api'
import { categoryService } from '../category.service'

describe('categoryService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getAll requests /categories', () => {
    categoryService.getAll()
    expect(apiGet).toHaveBeenCalledWith('/categories')
  })

  it('getById requests /categories/:id', () => {
    categoryService.getById(3)
    expect(apiGet).toHaveBeenCalledWith('/categories/3')
  })
})
