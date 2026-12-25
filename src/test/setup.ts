import '@testing-library/jest-dom/vitest'
import 'vitest-canvas-mock'
import { resetSession } from '../lib/session'

// jsdom implementiert scrollTo nicht.
window.scrollTo = vi.fn()

// Jeder Test ist eine eigene Spielsession.
beforeEach(() => resetSession())
