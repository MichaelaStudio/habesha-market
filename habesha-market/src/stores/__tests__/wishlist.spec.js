import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useWishlistStore } from '../wishlist'

const productA = { id: 1, name: 'Coffee' }
const productB = { id: 2, name: 'Spice' }

describe('wishlist store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes empty', () => {
    const store = useWishlistStore()
    expect(store.items).toEqual([])
  })

  it('adds a product', () => {
    const store = useWishlistStore()
    store.add(productA)
    expect(store.items).toHaveLength(1)
  })

  it('does not add a duplicate product', () => {
    const store = useWishlistStore()
    store.add(productA)
    store.add(productA)
    expect(store.items).toHaveLength(1)
  })

  it('removes a product by id', () => {
    const store = useWishlistStore()
    store.add(productA)
    store.add(productB)
    store.remove(productA.id)
    expect(store.items.map((p) => p.id)).toEqual([productB.id])
  })

  it('clears all items', () => {
    const store = useWishlistStore()
    store.add(productA)
    store.add(productB)
    store.clear()
    expect(store.items).toEqual([])
  })
})
