import { act, renderHook } from '@testing-library/react'
import { useWakeLock } from './useWakeLock'

function fakeWakeLock() {
  const sentinels: { release: ReturnType<typeof vi.fn> }[] = []
  const request = vi.fn(() => {
    const s = {
      release: vi.fn(() => Promise.resolve()),
      addEventListener: vi.fn(),
    }
    sentinels.push(s)
    return Promise.resolve(s)
  })
  vi.stubGlobal('navigator', { ...navigator, wakeLock: { request } })
  return { request, sentinels }
}

afterEach(() => vi.unstubAllGlobals())

describe('useWakeLock', () => {
  it('hält den Bildschirm an, solange aktiv, und gibt ihn danach frei', async () => {
    const { request, sentinels } = fakeWakeLock()
    const { rerender } = renderHook(({ on }) => useWakeLock(on), {
      initialProps: { on: true },
    })
    await act(async () => {})
    expect(request).toHaveBeenCalledWith('screen')
    rerender({ on: false })
    expect(sentinels[0].release).toHaveBeenCalled()
  })

  it('fordert nichts an, wenn inaktiv', async () => {
    const { request } = fakeWakeLock()
    renderHook(() => useWakeLock(false))
    await act(async () => {})
    expect(request).not.toHaveBeenCalled()
  })

  it('läuft ohne Browser-Support ohne Fehler', () => {
    expect(() => renderHook(() => useWakeLock(true))).not.toThrow()
  })
})
