import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useSearch } from '../useSearch'

const sampleItems = () =>
  ref([
    { id: 1, name: 'Ethiopian Coffee' },
    { id: 2, name: 'Berbere Spice' },
    { id: 3, name: 'Coffee Pot' },
  ])

describe('useSearch', () => {
  it('returns all items when the query is empty', () => {
    const items = sampleItems()
    const { results } = useSearch(items)
    expect(results.value).toHaveLength(3)
  })

  it('filters items by a case-insensitive name match', () => {
    const items = sampleItems()
    const { query, results } = useSearch(items)
    query.value = 'coffee'
    expect(results.value.map((i) => i.id)).toEqual([1, 3])
  })

  it('returns an empty array when nothing matches', () => {
    const items = sampleItems()
    const { query, results } = useSearch(items)
    query.value = 'xyz'
    expect(results.value).toEqual([])
  })

  it('reacts to changes in the source items', () => {
    const items = sampleItems()
    const { query, results } = useSearch(items)
    query.value = 'spice'
    expect(results.value).toHaveLength(1)
    items.value.push({ id: 4, name: 'Mitmita Spice' })
    expect(results.value).toHaveLength(2)
  })
})
