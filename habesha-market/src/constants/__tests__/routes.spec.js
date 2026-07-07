import { describe, it, expect } from 'vitest'
import { ROUTES } from '../routes'

describe('ROUTES', () => {
  it('defines the core navigation paths', () => {
    expect(ROUTES.HOME).toBe('/')
    expect(ROUTES.PRODUCTS).toBe('/products')
    expect(ROUTES.CART).toBe('/cart')
    expect(ROUTES.CHECKOUT).toBe('/checkout')
    expect(ROUTES.LOGIN).toBe('/login')
    expect(ROUTES.REGISTER).toBe('/register')
  })

  it('uses a dynamic segment for product details', () => {
    expect(ROUTES.PRODUCT_DETAILS).toBe('/product/:id')
  })

  it('has unique path values', () => {
    const values = Object.values(ROUTES)
    expect(new Set(values).size).toBe(values.length)
  })

  it('starts every path with a slash', () => {
    Object.values(ROUTES).forEach((path) => {
      expect(path.startsWith('/')).toBe(true)
    })
  })
})
