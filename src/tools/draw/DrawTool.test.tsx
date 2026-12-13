import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DrawTool from './DrawTool'

function setup() {
  render(<DrawTool />)
  const cv = screen.getByTestId('canvas') as HTMLCanvasElement
  const ctx = cv.getContext('2d')!
  return { cv, ctx }
}

type Kind = 'touch' | 'pen' | 'mouse'
const opts = (id: number, x: number, y: number, pointerType: Kind) => ({
  pointerId: id,
  clientX: x,
  clientY: y,
  pointerType,
  button: 0,
})
const down = (
  cv: Element,
  id: number,
  x: number,
  y: number,
  k: Kind = 'touch',
) => fireEvent.pointerDown(cv, opts(id, x, y, k))
const move = (
  cv: Element,
  id: number,
  x: number,
  y: number,
  k: Kind = 'touch',
) => fireEvent.pointerMove(cv, opts(id, x, y, k))
const up = (cv: Element, id: number, k: Kind = 'touch') =>
  fireEvent.pointerUp(cv, opts(id, 0, 0, k))

/** Einen Strich von links nach rechts malen. */
function stroke(cv: Element, id = 1, y = 50) {
  down(cv, id, 10, y)
  move(cv, id, 40, y)
  move(cv, id, 80, y)
  up(cv, id)
}

type Ctx = CanvasRenderingContext2D
type Method = 'arc' | 'fill' | 'moveTo' | 'lineTo' | 'quadraticCurveTo'
/** Der Canvas-Mock liefert schon Mocks; die Zählung beginnt erst jetzt. */
function spy(ctx: Ctx, m: Method) {
  const s = vi.spyOn(ctx, m)
  s.mockClear()
  return s
}

const btn = (name: string) => screen.getByRole('button', { name })
const pressed = (name: string) => btn(name).getAttribute('aria-pressed')

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Mal-Tafel: Bedienung', () => {
  it('hat zehn benannte Farben, Rot ist gewählt', () => {
    setup()
    const colors = screen
      .getByRole('group', { name: 'Farben' })
      .querySelectorAll('button')
    expect(colors).toHaveLength(10)
    expect(pressed('Rot')).toBe('true')
    expect(pressed('Blau')).toBe('false')
  })

  it('startet mit „mittel“ und zeigt die gewählte Dicke an', async () => {
    setup()
    expect(pressed('mittel')).toBe('true')
    await userEvent.click(btn('dick'))
    expect(pressed('dick')).toBe('true')
    expect(pressed('mittel')).toBe('false')
  })

  it('malt mit der gewählten Dicke und Farbe', async () => {
    const { cv, ctx } = setup()
    await userEvent.click(btn('dick'))
    await userEvent.click(btn('Blau'))
    stroke(cv)
    expect(ctx.lineWidth).toBe(22)
    expect(ctx.strokeStyle).toBe('#1e88e5')
  })

  it('Radiergummi löscht statt zu malen; eine Farbe beendet ihn', async () => {
    const { cv, ctx } = setup()
    await userEvent.click(btn('Radiergummi'))
    expect(pressed('Radiergummi')).toBe('true')
    expect(pressed('Rot')).toBe('false')
    const ops: string[] = []
    spy(ctx, 'fill').mockImplementation(() => {
      ops.push(ctx.globalCompositeOperation)
    })
    down(cv, 1, 10, 10)
    up(cv, 1)
    expect(ops).toEqual(['destination-out'])
    await userEvent.click(btn('Grün'))
    expect(pressed('Radiergummi')).toBe('false')
    expect(pressed('Grün')).toBe('true')
  })
})

describe('Mal-Tafel: Rückgängig und Neu', () => {
  it('sind ohne Zeichnung ausgeschaltet', () => {
    setup()
    expect(btn('Rückgängig')).toBeDisabled()
    expect(btn('Neu')).toBeDisabled()
  })

  it('Rückgängig nimmt den letzten Strich weg', async () => {
    const { cv, ctx } = setup()
    stroke(cv, 1, 20)
    stroke(cv, 2, 60)
    const moveTo = spy(ctx, 'moveTo')
    await userEvent.click(btn('Rückgängig'))
    // Neu gemalt wird nur noch der erste Strich
    expect(moveTo.mock.calls.every(([, y]) => y === 20)).toBe(true)
    expect(moveTo).toHaveBeenCalled()
    await userEvent.click(btn('Rückgängig'))
    expect(btn('Rückgängig')).toBeDisabled()
    expect(btn('Neu')).toBeDisabled()
  })

  it('„Neu“ lässt sich rückgängig machen', async () => {
    const { cv, ctx } = setup()
    stroke(cv)
    await userEvent.click(btn('Neu'))
    expect(btn('Neu')).toBeDisabled()
    expect(btn('Rückgängig')).toBeEnabled()
    const arc = spy(ctx, 'arc')
    await userEvent.click(btn('Rückgängig'))
    expect(arc).toHaveBeenCalledTimes(1)
    expect(btn('Neu')).toBeEnabled()
  })
})

describe('Mal-Tafel: Finger und Stift', () => {
  it('zwei Finger malen je ihren eigenen Strich', () => {
    const { cv, ctx } = setup()
    const moveTo = spy(ctx, 'moveTo')
    down(cv, 1, 10, 10)
    down(cv, 2, 200, 200)
    move(cv, 1, 20, 10)
    move(cv, 2, 210, 200)
    expect(moveTo.mock.calls).toEqual([
      [10, 10],
      [200, 200],
    ])
  })

  it('ignoriert den Handballen, solange der Stift aufliegt', () => {
    const { cv, ctx } = setup()
    down(cv, 5, 10, 10, 'pen')
    const moveTo = spy(ctx, 'moveTo')
    down(cv, 6, 100, 100)
    move(cv, 6, 140, 100)
    expect(moveTo).not.toHaveBeenCalled()
    move(cv, 5, 30, 10, 'pen')
    expect(moveTo).toHaveBeenCalledWith(10, 10)
  })

  it('verwirft einen Handballen, der schon vor dem Stift auflag', async () => {
    const { cv } = setup()
    down(cv, 6, 100, 100)
    expect(btn('Rückgängig')).toBeEnabled()
    down(cv, 5, 10, 10, 'pen')
    up(cv, 5, 'pen')
    await userEvent.click(btn('Rückgängig'))
    // Nur der Stiftstrich war gespeichert
    expect(btn('Rückgängig')).toBeDisabled()
  })

  it('nimmt beim schnellen Malen alle Zwischenpunkte mit', () => {
    const { cv, ctx } = setup()
    down(cv, 1, 0, 0)
    const ev = new PointerEvent('pointermove', {
      pointerId: 1,
      clientX: 30,
      clientY: 0,
      bubbles: true,
    })
    const pts = [10, 20, 30].map((x) => ({ clientX: x, clientY: 0 }))
    Object.defineProperty(ev, 'getCoalescedEvents', { value: () => pts })
    const curve = spy(ctx, 'quadraticCurveTo')
    const line = spy(ctx, 'lineTo')
    cv.dispatchEvent(ev)
    expect(line).toHaveBeenCalledTimes(1)
    expect(curve).toHaveBeenCalledTimes(2)
  })
})

describe('Mal-Tafel: Grössenänderung', () => {
  it('passt die Fläche an und malt die Zeichnung neu', () => {
    let onResize = () => {}
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: () => void) {
          onResize = cb
        }
        observe() {}
        disconnect() {}
      },
    )
    let width = 300
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => ({ width, height: 320, left: 0, top: 0 }) as DOMRect,
    )
    const { cv, ctx } = setup()
    expect(cv.width).toBe(300)
    stroke(cv)
    const arc = spy(ctx, 'arc')
    // Gleiche Grösse: nichts tun
    onResize()
    expect(arc).not.toHaveBeenCalled()
    width = 500
    onResize()
    expect(cv.width).toBe(500)
    expect(arc).toHaveBeenCalledTimes(1)
    // Wieder schmaler und breiter: Die Zeichnung ist nicht abgeschnitten
    width = 200
    onResize()
    width = 500
    onResize()
    expect(arc).toHaveBeenCalledTimes(3)
  })
})
