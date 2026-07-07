import { describe, it, expect, vi } from 'vitest'
import { slugify, truncate, isEmpty, delay } from '../helpers'

describe('slugify', () => {
  it('lowercases and replaces spaces with hyphens', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('trims surrounding whitespace', () => {
    expect(slugify('  Padded Text  ')).toBe('padded-text')
  })

  it('strips characters that are not word chars or hyphens', () => {
    expect(slugify('Habesha Coffee & Spices!')).toBe('habesha-coffee--spices')
  })

  it('keeps numbers and underscores', () => {
    expect(slugify('Product_42 Name')).toBe('product_42-name')
  })
})

describe('truncate', () => {
  it('returns an empty string for falsy input', () => {
    expect(truncate('')).toBe('')
    expect(truncate(null)).toBe('')
    expect(truncate(undefined)).toBe('')
  })

  it('does not truncate text shorter than the limit', () => {
    expect(truncate('short', 100)).toBe('short')
  })

  it('truncates and appends an ellipsis when longer than the limit', () => {
    expect(truncate('abcdefghij', 5)).toBe('abcde...')
  })

  it('does not truncate text exactly at the limit', () => {
    expect(truncate('abcde', 5)).toBe('abcde')
  })

  it('defaults to a length of 100', () => {
    const text = 'a'.repeat(150)
    expect(truncate(text)).toBe('a'.repeat(100) + '...')
  })
})

describe('isEmpty', () => {
  it('treats null, undefined and empty string as empty', () => {
    expect(isEmpty(null)).toBe(true)
    expect(isEmpty(undefined)).toBe(true)
    expect(isEmpty('')).toBe(true)
  })

  it('treats empty arrays as empty', () => {
    expect(isEmpty([])).toBe(true)
  })

  it('treats non-empty values as not empty', () => {
    expect(isEmpty('text')).toBe(false)
    expect(isEmpty([1])).toBe(false)
    expect(isEmpty(0)).toBe(false)
    expect(isEmpty(false)).toBe(false)
    expect(isEmpty({})).toBe(false)
  })
})

describe('delay', () => {
  it('resolves after the given number of milliseconds', async () => {
    vi.useFakeTimers()
    const spy = vi.fn()
    delay(1000).then(spy)

    await vi.advanceTimersByTimeAsync(999)
    expect(spy).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(1)
    expect(spy).toHaveBeenCalledOnce()

    vi.useRealTimers()
  })
})
