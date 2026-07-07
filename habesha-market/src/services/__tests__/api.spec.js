import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { apiGet, apiPost, apiDelete } from '../api'

const BASE = 'https://api.habeshamarket.com'

describe('api service', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const ok = (data) => ({ ok: true, json: () => Promise.resolve(data) })
  const fail = () => ({ ok: false, json: () => Promise.resolve({}) })

  describe('apiGet', () => {
    it('requests the endpoint and returns parsed json', async () => {
      fetch.mockResolvedValue(ok({ id: 1 }))
      const result = await apiGet('/products')
      expect(fetch).toHaveBeenCalledWith(`${BASE}/products`)
      expect(result).toEqual({ id: 1 })
    })

    it('throws when the response is not ok', async () => {
      fetch.mockResolvedValue(fail())
      await expect(apiGet('/products')).rejects.toThrow('GET request failed')
    })
  })

  describe('apiPost', () => {
    it('posts a JSON body and returns parsed json', async () => {
      fetch.mockResolvedValue(ok({ token: 'x' }))
      const result = await apiPost('/auth/login', { email: 'a@b.com' })
      expect(fetch).toHaveBeenCalledWith(`${BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'a@b.com' }),
      })
      expect(result).toEqual({ token: 'x' })
    })

    it('throws when the response is not ok', async () => {
      fetch.mockResolvedValue(fail())
      await expect(apiPost('/auth/login', {})).rejects.toThrow('POST request failed')
    })
  })

  describe('apiDelete', () => {
    it('sends a DELETE request and returns parsed json', async () => {
      fetch.mockResolvedValue(ok({ deleted: true }))
      const result = await apiDelete('/products/1')
      expect(fetch).toHaveBeenCalledWith(`${BASE}/products/1`, { method: 'DELETE' })
      expect(result).toEqual({ deleted: true })
    })

    it('throws when the response is not ok', async () => {
      fetch.mockResolvedValue(fail())
      await expect(apiDelete('/products/1')).rejects.toThrow('DELETE request failed')
    })
  })
})
