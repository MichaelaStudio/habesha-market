import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCart } from '../useCart'

const product = { id: 1, name: 'Coffee', price: 100 }
const other = { id: 2, name: 'Spice', price: 50 }

describe('useCart', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts empty', () => {
    const { items, count, total } = useCart()
    expect(items.value).toEqual([])
    expect(count.value).toBe(0)
    expect(total.value).toBe(0)
  })

  it('adds products and exposes reactive count and total', () => {
    const { add, count, total } = useCart()
    add(product)
    add(other)
    expect(count.value).toBe(2)
    expect(total.value).toBe(150)
  })

  it('increments quantity of an existing product instead of duplicating', () => {
    const { add, count, total } = useCart()
    add(product)
    add(product)
    expect(count.value).toBe(1)
    expect(total.value).toBe(200)
  })

  it('removes a product by id', () => {
    const { add, remove, count } = useCart()
    add(product)
    add(other)
    remove(product.id)
    expect(count.value).toBe(1)
  })

  it('clears the cart', () => {
    const { add, clear, count } = useCart()
    add(product)
    clear()
    expect(count.value).toBe(0)
  })
})
