import { describe, it, expect } from 'vitest'
import { formatCurrency } from '../currency'

describe('formatCurrency', () => {
  it('returns an empty string for null or undefined', () => {
    expect(formatCurrency(null)).toBe('')
    expect(formatCurrency(undefined)).toBe('')
  })

  it('formats a numeric amount as ETB by default', () => {
    const result = formatCurrency(1500)
    expect(result).toContain('1,500')
    expect(result).toMatch(/ETB|Br/)
  })

  it('formats zero', () => {
    const result = formatCurrency(0)
    expect(result).toContain('0')
  })

  it('respects an explicit currency code', () => {
    const result = formatCurrency(10, 'USD')
    expect(result).toContain('10')
    expect(result).toMatch(/\$|USD/)
  })

  it('matches Intl.NumberFormat output exactly', () => {
    const expected = new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
    }).format(2499.99)
    expect(formatCurrency(2499.99)).toBe(expected)
  })
})
