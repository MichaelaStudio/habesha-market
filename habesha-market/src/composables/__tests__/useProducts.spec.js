import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { defineComponent } from 'vue'
import { mount, flushPromises } from '@vue/test-utils'
import { useProducts } from '../useProducts'

// useProducts calls onMounted, so it must run inside a component instance.
function mountComposable() {
  let exposed
  const Comp = defineComponent({
    setup() {
      exposed = useProducts()
      return () => null
    },
  })
  const wrapper = mount(Comp)
  return { wrapper, get: () => exposed }
}

describe('useProducts', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('fetches products on mount and populates state', async () => {
    fetch.mockResolvedValue({ json: () => Promise.resolve([{ id: 1 }]) })
    const { get } = mountComposable()
    await flushPromises()
    expect(fetch).toHaveBeenCalledWith('/data/products.json')
    expect(get().products.value).toEqual([{ id: 1 }])
    expect(get().loading.value).toBe(false)
  })

  it('logs an error and resets loading when the fetch fails', async () => {
    const errSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
    fetch.mockRejectedValue(new Error('network'))
    const { get } = mountComposable()
    await flushPromises()
    expect(errSpy).toHaveBeenCalled()
    expect(get().products.value).toEqual([])
    expect(get().loading.value).toBe(false)
  })

  it('exposes a fetchProducts method that can be re-invoked', async () => {
    fetch.mockResolvedValue({ json: () => Promise.resolve([{ id: 2 }]) })
    const { get } = mountComposable()
    await flushPromises()
    fetch.mockResolvedValue({ json: () => Promise.resolve([{ id: 3 }, { id: 4 }]) })
    await get().fetchProducts()
    expect(get().products.value).toHaveLength(2)
  })
})
