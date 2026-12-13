import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { getGame } from '../../games'
import { speak, tone } from '../../lib/audio'
import { HOUSE_CORNERS } from '../../lib/draw'
import DrawTool from './DrawTool'

vi.mock('../../lib/audio', () => ({
  tone: vi.fn(),
  speak: vi.fn(),
  stopSpeech: vi.fn(),
}))

/** Mal-Tafel eines Spiels, in einem Router (für das Vollbild). */
function setup(id = 'maltafel') {
  const game = getGame(id)!
  const router = createMemoryRouter(
    [{ path: '/', element: <DrawTool key={id} game={game} color="#123456" /> }],
    { initialEntries: [`/?spiel=${id}`] },
  )
  const view = render(<RouterProvider router={router} />)
  const cv = screen.getByTestId('canvas') as HTMLCanvasElement
  const ctx = cv.getContext('2d')!
  return { cv, ctx, router, ...view }
}

/** Tafel von 1000 × 1000 Pixeln: Bildschirm- und Papier-Koordinaten sind gleich. */
function paperBoard() {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 1000,
    height: 1000,
    left: 0,
    top: 0,
  } as DOMRect)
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
  vi.mocked(tone).mockClear()
  vi.mocked(speak).mockClear()
  sessionStorage.clear()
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

describe('Mal-Tafel: Zeichnung bleibt erhalten', () => {
  it('ist nach Schliessen und Öffnen wieder da, je Spiel', () => {
    const first = setup()
    stroke(first.cv)
    first.unmount()
    const again = setup()
    expect(btn('Rückgängig')).toBeEnabled()
    expect(btn('Neu')).toBeEnabled()
    again.unmount()
    setup('mondgesicht')
    expect(btn('Neu')).toBeDisabled()
  })

  it('übersteht einen gesperrten Speicher', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('voll', 'QuotaExceededError')
    })
    const { cv } = setup()
    expect(() => stroke(cv)).not.toThrow()
    expect(btn('Neu')).toBeEnabled()
  })
})

describe('Mal-Tafel: Vollbild', () => {
  it('öffnet mit eigenem Verlaufseintrag; Zurück schliesst es', async () => {
    const { cv, router } = setup()
    stroke(cv)
    await userEvent.click(btn('Vollbild'))
    const full = screen.getByRole('dialog', { name: 'Mal-Tafel im Vollbild' })
    expect(full.parentElement).toBe(document.body)
    expect(screen.getAllByTestId('canvas')).toHaveLength(1)
    // Die Zeichnung ist mitgekommen
    expect(btn('Neu')).toBeEnabled()
    await act(() => router.navigate(-1))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(btn('Vollbild')).toBeInTheDocument()
  })

  it('schliesst mit ✕ und Escape, ohne den Dialog dahinter zu schliessen', async () => {
    const { router } = setup()
    const sheetKeys = vi.fn()
    document.addEventListener('keydown', (e) => {
      if (!e.defaultPrevented) sheetKeys(e.key)
    })
    await userEvent.click(btn('Vollbild'))
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(sheetKeys).not.toHaveBeenCalled()
    expect(router.state.location.search).toBe('?spiel=maltafel')
    await userEvent.click(btn('Vollbild'))
    await userEvent.click(btn('Vollbild schliessen'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('Mal-Tafel: Teilen', () => {
  it('geht erst mit einer Zeichnung und teilt ein PNG', async () => {
    const share = vi.fn(() => Promise.resolve())
    vi.stubGlobal('navigator', { ...navigator, canShare: () => true, share })
    const { cv } = setup()
    expect(btn('Bild teilen')).toBeDisabled()
    stroke(cv)
    await userEvent.click(btn('Bild teilen'))
    await vi.waitFor(() => expect(share).toHaveBeenCalled())
    const [data] = share.mock.calls[0] as unknown as [ShareData]
    expect(data.files?.[0].name).toBe('maltafel.png')
    expect(data.title).toBe('Mal-Tafel')
  })
})

describe('Mal-Tafel: Ausmalbilder und Spiegeln', () => {
  it('wählt ein Bild als neues Blatt; Rückgängig bringt das alte zurück', async () => {
    const { cv } = setup()
    expect(pressed('Leeres Blatt')).toBe('true')
    stroke(cv)
    await userEvent.click(btn('Fisch'))
    expect(pressed('Fisch')).toBe('true')
    expect(btn('Neu')).toBeDisabled()
    await userEvent.click(btn('Rückgängig'))
    expect(pressed('Leeres Blatt')).toBe('true')
    expect(btn('Neu')).toBeEnabled()
  })

  it('zeichnet die Vorlage auf die Ebene über der Zeichnung', async () => {
    paperBoard()
    setup()
    const overlay = document.querySelector('canvas[aria-hidden]')!
    const octx = (overlay as HTMLCanvasElement).getContext('2d')!
    const ellipse = vi.spyOn(octx, 'ellipse')
    ellipse.mockClear()
    await userEvent.click(btn('Fisch'))
    expect(ellipse).toHaveBeenCalledWith(450, 500, 280, 180, 0, 0, Math.PI * 2)
  })

  it('malt beim Spiegeln jeden Strich doppelt', async () => {
    paperBoard()
    const { cv, ctx } = setup()
    await userEvent.click(btn('Spiegeln'))
    expect(pressed('Spiegeln')).toBe('true')
    const moveTo = spy(ctx, 'moveTo')
    down(cv, 1, 100, 100)
    move(cv, 1, 200, 100)
    expect(moveTo).toHaveBeenCalledTimes(2)
  })

  it('gibt es nur auf der Mal-Tafel', () => {
    setup('dreigewinnt')
    expect(screen.queryByRole('group', { name: 'Bilder' })).toBeNull()
  })
})

describe('Drei in einer Reihe', () => {
  it('liegt ein Gitter auf der Tafel, „Neu“ behält es', async () => {
    paperBoard()
    const { cv } = setup('dreigewinnt')
    const overlay = document.querySelector(
      'canvas[aria-hidden]',
    ) as HTMLCanvasElement
    const octx = overlay.getContext('2d')!
    expect(vi.spyOn(octx, 'lineTo')).toHaveBeenCalledWith(360, 920)
    const wipe = vi.spyOn(octx, 'clearRect')
    wipe.mockClear()
    stroke(cv)
    await userEvent.click(btn('Neu'))
    // Nur die Zeichnung ist weg, das Gitter bleibt liegen
    expect(btn('Neu')).toBeDisabled()
    expect(wipe).not.toHaveBeenCalled()
  })
})

describe('Ohne Absetzen', () => {
  it('ist nach dem ersten Strich fertig', () => {
    const { cv, ctx } = setup('einlinienbild')
    expect(screen.getByText(/in einem Zug/)).toBeInTheDocument()
    down(cv, 1, 10, 10)
    expect(screen.getByText(/Nicht loslassen/)).toBeInTheDocument()
    move(cv, 1, 50, 50)
    up(cv, 1)
    expect(screen.getByText(/Fertig! Wer errät/)).toBeInTheDocument()
    const arc = spy(ctx, 'arc')
    down(cv, 2, 100, 100)
    expect(arc).not.toHaveBeenCalled()
  })

  it('zählt blosses Antippen nicht', () => {
    const { cv } = setup('einlinienbild')
    down(cv, 1, 10, 10)
    up(cv, 1)
    expect(screen.getByText(/in einem Zug/)).toBeInTheDocument()
    expect(btn('Neu')).toBeDisabled()
  })
})

describe('Punkt, Punkt, Komma, Strich', () => {
  it('liest zu jedem Strich den nächsten Teil des Verses vor', () => {
    const { cv } = setup('mondgesicht')
    for (let i = 0; i < 5; i++) stroke(cv, i + 1, 20 + i * 20)
    expect(vi.mocked(speak).mock.calls.map(([w]) => w)).toEqual([
      'Punkt',
      'Punkt',
      'Komma',
      'Strich',
      'fertig ist das Mondgesicht',
    ])
    expect(screen.getByText(/Ohren und Haare/)).toBeInTheDocument()
    stroke(cv, 9)
    expect(speak).toHaveBeenCalledTimes(5)
  })
})

describe('Haus vom Nikolaus', () => {
  /** Ein Strich durch die Ecken (0 unten links … 4 Dachspitze). */
  function house(cv: Element, corners: number[], lift = true) {
    const [first, ...rest] = corners.map((i) => HOUSE_CORNERS[i])
    down(cv, 1, first[0], first[1])
    for (const [x, y] of rest) move(cv, 1, x, y)
    if (lift) up(cv, 1)
  }

  it('zählt Linien mit Silben und Tönen bis zum fertigen Haus', () => {
    paperBoard()
    const { cv } = setup('nikolaushaus')
    expect(screen.getByText(/ohne abzusetzen/)).toBeInTheDocument()
    house(cv, [0, 1, 2, 3], false)
    expect(document.querySelectorAll('span[class*="on"]')).toHaveLength(3)
    up(cv, 1)
    expect(screen.getByText(/Abgesetzt!/)).toBeInTheDocument()
    // Neuer Versuch auf frischem Blatt
    house(cv, [0, 1, 2, 3, 0, 2, 4, 3, 1])
    expect(
      screen.getByText(/Das ist das Haus vom Nikolaus/),
    ).toBeInTheDocument()
    expect(tone).toHaveBeenCalled()
  })

  it('meldet eine doppelte Linie', () => {
    paperBoard()
    const { cv } = setup('nikolaushaus')
    house(cv, [0, 1, 0], false)
    expect(screen.getByText(/gibt es schon/)).toBeInTheDocument()
  })
})
