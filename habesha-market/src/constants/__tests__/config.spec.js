import { describe, it, expect } from 'vitest'
import {
  APP_NAME,
  APP_DESCRIPTION,
  CURRENCY,
  API_BASE_URL,
  PAGINATION_LIMIT,
  IMAGE_PLACEHOLDER,
  DELIVERY_FEE,
} from '../config'

describe('config constants', () => {
  it('exposes the app name and description', () => {
    expect(APP_NAME).toBe('Habesha Market')
    expect(typeof APP_DESCRIPTION).toBe('string')
    expect(APP_DESCRIPTION.length).toBeGreaterThan(0)
  })

  it('uses ETB as the default currency', () => {
    expect(CURRENCY).toBe('ETB')
  })

  it('exposes a valid API base url', () => {
    expect(API_BASE_URL).toMatch(/^https?:\/\//)
  })

  it('has a positive pagination limit', () => {
    expect(PAGINATION_LIMIT).toBeGreaterThan(0)
  })

  it('exposes an image placeholder path', () => {
    expect(IMAGE_PLACEHOLDER).toContain('placeholder')
  })

  it('defaults delivery fee to zero', () => {
    expect(DELIVERY_FEE).toBe(0)
  })
})
