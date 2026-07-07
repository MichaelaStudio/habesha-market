import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProductStore } from '../products'

const sample = [
  { id: 1, name: 'Nike Air', price: 3200, category: 'Shoes', brand: 'Nike', rating: 4.8, sizes: ['41', '42'], colors: ['White'] },
  { id: 2, name: 'Adidas Run', price: 1500, category: 'Shoes', brand: 'Adidas', rating: 4.0, sizes: ['42', '43'], colors: ['Black'] },
  { id: 3, name: 'Coffee Bag', price: 500, category: 'Coffee', brand: 'Habesha', rating: 5.0, sizes: [], colors: ['Brown'] },
  { id: 4, name: 'Nike Cap', price: 800, category: 'Accessories', brand: 'Nike', rating: 3.5, sizes: [], colors: ['White', 'Red'] },
]

function freshStore() {
  const store = useProductStore()
  store.allProducts = JSON.parse(JSON.stringify(sample))
  return store
}

describe('products store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  describe('filteredProducts', () => {
    it('returns all products by default', () => {
      const store = freshStore()
      expect(store.filteredProducts).toHaveLength(4)
    })

    it('filters by search query across name and brand', () => {
      const store = freshStore()
      store.setSearchQuery('nike')
      expect(store.filteredProducts.map((p) => p.id).sort()).toEqual([1, 4])
    })

    it('filters by category', () => {
      const store = freshStore()
      store.toggleFilter('categories', 'Coffee')
      expect(store.filteredProducts.map((p) => p.id)).toEqual([3])
    })

    it('filters by brand', () => {
      const store = freshStore()
      store.toggleFilter('brands', 'Adidas')
      expect(store.filteredProducts.map((p) => p.id)).toEqual([2])
    })

    it('filters by price range', () => {
      const store = freshStore()
      store.setPriceRange(700, 2000)
      expect(store.filteredProducts.map((p) => p.id).sort()).toEqual([2, 4])
    })

    it('filters by minimum rating', () => {
      const store = freshStore()
      store.setMinRating(4.5)
      expect(store.filteredProducts.map((p) => p.id).sort()).toEqual([1, 3])
    })

    it('filters by sizes', () => {
      const store = freshStore()
      store.toggleFilter('sizes', '43')
      expect(store.filteredProducts.map((p) => p.id)).toEqual([2])
    })

    it('filters by colors', () => {
      const store = freshStore()
      store.toggleFilter('colors', 'Red')
      expect(store.filteredProducts.map((p) => p.id)).toEqual([4])
    })
  })

  describe('sorting', () => {
    it('sorts by price ascending', () => {
      const store = freshStore()
      store.setSortBy('price-low')
      expect(store.filteredProducts.map((p) => p.price)).toEqual([500, 800, 1500, 3200])
    })

    it('sorts by price descending', () => {
      const store = freshStore()
      store.setSortBy('price-high')
      expect(store.filteredProducts.map((p) => p.price)).toEqual([3200, 1500, 800, 500])
    })

    it('sorts by rating descending', () => {
      const store = freshStore()
      store.setSortBy('rating')
      expect(store.filteredProducts[0].id).toBe(3)
    })

    it('sorts by newest (higher id first)', () => {
      const store = freshStore()
      store.setSortBy('newest')
      expect(store.filteredProducts.map((p) => p.id)).toEqual([4, 3, 2, 1])
    })
  })

  describe('pagination', () => {
    it('paginates filtered products', () => {
      const store = freshStore()
      store.itemsPerPage = 2
      expect(store.paginatedProducts.map((p) => p.id)).toEqual([1, 2])
      store.setPage(2)
      expect(store.paginatedProducts.map((p) => p.id)).toEqual([3, 4])
    })

    it('computes total pages', () => {
      const store = freshStore()
      store.itemsPerPage = 3
      expect(store.totalPages).toBe(2)
    })

    it('ignores out-of-range page numbers', () => {
      const store = freshStore()
      store.itemsPerPage = 2
      store.setPage(0)
      expect(store.currentPage).toBe(1)
      store.setPage(99)
      expect(store.currentPage).toBe(1)
    })

    it('resets to page 1 when the search query changes', () => {
      const store = freshStore()
      store.itemsPerPage = 2
      store.setPage(2)
      store.setSearchQuery('nike')
      expect(store.currentPage).toBe(1)
    })
  })

  describe('available facets', () => {
    it('lists unique categories, brands, sizes and colors', () => {
      const store = freshStore()
      expect(store.availableCategories.sort()).toEqual(['Accessories', 'Coffee', 'Shoes'])
      expect(store.availableBrands.sort()).toEqual(['Adidas', 'Habesha', 'Nike'])
      expect(store.availableSizes.sort()).toEqual(['41', '42', '43'])
      expect(store.availableColors.sort()).toEqual(['Black', 'Brown', 'Red', 'White'])
    })
  })

  describe('filter toggling and clearing', () => {
    it('toggles a filter value on and off', () => {
      const store = freshStore()
      store.toggleFilter('categories', 'Shoes')
      expect(store.filters.categories).toContain('Shoes')
      store.toggleFilter('categories', 'Shoes')
      expect(store.filters.categories).not.toContain('Shoes')
    })

    it('clears all filters and search', () => {
      const store = freshStore()
      store.setSearchQuery('nike')
      store.toggleFilter('brands', 'Nike')
      store.setMinRating(4)
      store.clearFilters()
      expect(store.searchQuery).toBe('')
      expect(store.filters.brands).toEqual([])
      expect(store.filters.minRating).toBe(0)
      expect(store.currentPage).toBe(1)
    })
  })

  describe('view mode persistence', () => {
    it('sets view mode and persists it to localStorage', () => {
      const store = freshStore()
      store.setViewMode('list')
      expect(store.viewMode).toBe('list')
      expect(localStorage.getItem('productsViewMode')).toBe('list')
    })

    it('restores a valid saved view mode on initialize', () => {
      localStorage.setItem('productsViewMode', 'list')
      const store = freshStore()
      store.initializeStore()
      expect(store.viewMode).toBe('list')
    })

    it('ignores an invalid saved view mode on initialize', () => {
      localStorage.setItem('productsViewMode', 'bogus')
      const store = freshStore()
      store.initializeStore()
      expect(store.viewMode).toBe('grid')
    })
  })

  describe('fetchProducts', () => {
    it('toggles isLoading around the simulated request', async () => {
      vi.useFakeTimers()
      const store = freshStore()
      const promise = store.fetchProducts()
      expect(store.isLoading).toBe(true)
      await vi.advanceTimersByTimeAsync(800)
      await promise
      expect(store.isLoading).toBe(false)
      vi.useRealTimers()
    })
  })
})
