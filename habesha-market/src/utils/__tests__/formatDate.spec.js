import { describe, it, expect } from 'vitest'
import { formatDate } from '../formatDate'

describe('formatDate', () => {
  it('returns an empty string for falsy input', () => {
    expect(formatDate(null)).toBe('')
    expect(formatDate(undefined)).toBe('')
    expect(formatDate('')).toBe('')
  })

  it('formats an ISO date string', () => {
    const result = formatDate('2023-01-15')
    expect(result).toContain('2023')
    expect(result).toContain('15')
  })

  it('formats a Date object', () => {
    const result = formatDate(new Date('2024-12-25'))
    expect(result).toContain('2024')
    expect(result).toContain('25')
  })

  it('matches toLocaleDateString output exactly', () => {
    const date = '2022-06-30'
    const expected = new Date(date).toLocaleDateString('en-ET', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
    expect(formatDate(date)).toBe(expected)
  })
})
