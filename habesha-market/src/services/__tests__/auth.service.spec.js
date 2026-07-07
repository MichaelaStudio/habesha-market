import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('../api', () => ({
  apiPost: vi.fn(),
}))

import { apiPost } from '../api'
import { authService } from '../auth.service'

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('login posts to /auth/login', () => {
    apiPost.mockResolvedValue({ token: 'x' })
    authService.login({ email: 'a@b.com' })
    expect(apiPost).toHaveBeenCalledWith('/auth/login', { email: 'a@b.com' })
  })

  it('register posts to /auth/register', () => {
    apiPost.mockResolvedValue({ token: 'y' })
    authService.register({ email: 'c@d.com' })
    expect(apiPost).toHaveBeenCalledWith('/auth/register', { email: 'c@d.com' })
  })

  it('setToken and getToken persist via localStorage', () => {
    authService.setToken('token-123')
    expect(localStorage.getItem('token')).toBe('token-123')
    expect(authService.getToken()).toBe('token-123')
  })

  it('getToken returns null when no token is stored', () => {
    expect(authService.getToken()).toBeNull()
  })

  it('logout removes the stored token', () => {
    authService.setToken('token-123')
    authService.logout()
    expect(authService.getToken()).toBeNull()
  })
})
