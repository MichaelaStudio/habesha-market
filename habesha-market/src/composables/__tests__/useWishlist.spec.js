import { describe, it, expect, beforeEach } from 'vitest'
import { useWishlist } from '../useWishlist'

const productA = { id: 1, name: 'Coffee' }
const productB = { id: 2, name: 'Spice' }

describe('useWishlist', () => {
  // The composable holds a module-level shared list, so reset before each test.
  beforeEach(() => {
    useWishlist().clearWishlist()
  })

  it('adds a product to the wishlist', () => {
    const { addToWishlist, wishlist, count } = useWishlist()
    addToWishlist(productA)
    expect(wishlist.value).toHaveLength(1)
    expect(count.value).toBe(1)
  })

  it('does not add the same product twice', () => {
    const { addToWishlist, count } = useWishlist()
    addToWishlist(productA)
    addToWishlist(productA)
    expect(count.value).toBe(1)
  })

  it('removes a product by id', () => {
    const { addToWishlist, removeFromWishlist, count } = useWishlist()
    addToWishlist(productA)
    addToWishlist(productB)
    removeFromWishlist(productA.id)
    expect(count.value).toBe(1)
  })

  it('reports membership via isInWishlist', () => {
    const { addToWishlist, isInWishlist } = useWishlist()
    addToWishlist(productA)
    expect(isInWishlist(1)).toBe(true)
    expect(isInWishlist(99)).toBe(false)
  })

  it('clears the entire wishlist', () => {
    const { addToWishlist, clearWishlist, count } = useWishlist()
    addToWishlist(productA)
    addToWishlist(productB)
    clearWishlist()
    expect(count.value).toBe(0)
  })

  it('shares state across separate invocations', () => {
    const first = useWishlist()
    const second = useWishlist()
    first.addToWishlist(productA)
    expect(second.count.value).toBe(1)
  })
})
