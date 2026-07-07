import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('../../services/auth.service', () => ({
  authService: {
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    getToken: vi.fn(() => null),
    setToken: vi.fn(),
  },
}))

import { authService } from '../../services/auth.service'
import { useAuthStore } from '../auth'

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    authService.getToken.mockReturnValue(null)
  })

  it('initializes token from authService', () => {
    authService.getToken.mockReturnValue('existing-token')
    setActivePinia(createPinia())
    const store = useAuthStore()
    expect(store.token).toBe('existing-token')
    expect(store.user).toBeNull()
  })

  it('logs in, storing user and token', async () => {
    authService.login.mockResolvedValue({ user: { id: 1 }, token: 'abc' })
    const store = useAuthStore()
    await store.login({ email: 'a@b.com', password: 'x' })
    expect(authService.login).toHaveBeenCalledWith({ email: 'a@b.com', password: 'x' })
    expect(store.user).toEqual({ id: 1 })
    expect(store.token).toBe('abc')
    expect(authService.setToken).toHaveBeenCalledWith('abc')
  })

  it('registers, storing user and token', async () => {
    authService.register.mockResolvedValue({ user: { id: 2 }, token: 'def' })
    const store = useAuthStore()
    await store.register({ email: 'c@d.com', password: 'y' })
    expect(authService.register).toHaveBeenCalledOnce()
    expect(store.user).toEqual({ id: 2 })
    expect(store.token).toBe('def')
    expect(authService.setToken).toHaveBeenCalledWith('def')
  })

  it('logs out, clearing user and token', () => {
    const store = useAuthStore()
    store.user = { id: 1 }
    store.token = 'abc'
    store.logout()
    expect(store.user).toBeNull()
    expect(store.token).toBeNull()
    expect(authService.logout).toHaveBeenCalledOnce()
  })
})
