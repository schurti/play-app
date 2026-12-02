import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useProgressive } from './useProgressive'

const items = Array.from({ length: 100 }, (_, i) => ({ id: i }))

describe('useProgressive', () => {
  it('behält die Anzahl, wenn dieselbe Liste als neues Array kommt', () => {
    const { result, rerender } = renderHook(
      ({ list }) => useProgressive(list, 30),
      { initialProps: { list: items } },
    )
    act(() => result.current.showMore())
    expect(result.current.shown).toHaveLength(60)

    // z. B. Seite rendert neu, weil ein Spiel geöffnet wird (?spiel=…)
    rerender({ list: [...items] })
    expect(result.current.shown).toHaveLength(60)
  })

  it('beginnt bei einer anderen Liste wieder von vorne', () => {
    const { result, rerender } = renderHook(
      ({ list }) => useProgressive(list, 30),
      { initialProps: { list: items } },
    )
    act(() => result.current.showMore())
    rerender({ list: items.slice(1) })
    expect(result.current.shown).toHaveLength(30)
  })
})
