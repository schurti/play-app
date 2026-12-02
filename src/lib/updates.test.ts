import { createUpdateGate } from './updates'

function setVisibility(v: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    get: () => v,
  })
  document.dispatchEvent(new Event('visibilitychange'))
}

afterEach(() => setVisibility('visible'))

describe('createUpdateGate', () => {
  it('lädt nicht neu, solange die App sichtbar ist', () => {
    const apply = vi.fn()
    const gate = createUpdateGate(apply)
    setVisibility('visible')
    gate.onNeedRefresh()
    expect(apply).not.toHaveBeenCalled()
    setVisibility('hidden')
    expect(apply).toHaveBeenCalledTimes(1)
    // nur einmal
    setVisibility('visible')
    setVisibility('hidden')
    expect(apply).toHaveBeenCalledTimes(1)
  })

  it('übernimmt sofort, wenn die App schon im Hintergrund ist', () => {
    const apply = vi.fn()
    const gate = createUpdateGate(apply)
    setVisibility('hidden')
    gate.onNeedRefresh()
    expect(apply).toHaveBeenCalledTimes(1)
  })

  it('fragt beim Zurückkehren nach einer neuen Version', () => {
    const update = vi.fn(() => Promise.resolve())
    const gate = createUpdateGate(vi.fn())
    gate.onRegistered({ update } as unknown as ServiceWorkerRegistration)
    setVisibility('hidden')
    setVisibility('visible')
    expect(update).toHaveBeenCalledTimes(1)
  })
})
