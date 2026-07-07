import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../cart'

const product = { id: 1, name: 'Coffee', price: 100 }
const other = { id: 2, name: 'Spice', price: 50 }

describe('cart store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with an empty item list', () => {
    const cart = useCartStore()
    expect(cart.items).toEqual([])
    expect(cart.totalPrice).toBe(0)
  })

  it('adds a new product with quantity 1', () => {
    const cart = useCartStore()
    cart.addToCart(product)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].qty).toBe(1)
  })

  it('increments quantity for a product already in the cart', () => {
    const cart = useCartStore()
    cart.addToCart(product)
    cart.addToCart(product)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].qty).toBe(2)
  })

  it('computes totalPrice from price and quantity', () => {
    const cart = useCartStore()
    cart.addToCart(product)
    cart.addToCart(product)
    cart.addToCart(other)
    expect(cart.totalPrice).toBe(250)
  })

  it('removes a product by id', () => {
    const cart = useCartStore()
    cart.addToCart(product)
    cart.addToCart(other)
    cart.removeFromCart(product.id)
    expect(cart.items.map((i) => i.id)).toEqual([other.id])
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.addToCart(product)
    cart.clearCart()
    expect(cart.items).toEqual([])
  })
})
