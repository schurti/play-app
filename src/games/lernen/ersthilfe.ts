import { defineGame } from '../types'

export default defineGame({
  id: 'ersthilfe',
  title: 'Pflaster-Profi',
  emoji: '🩹',
  category: 'lernen',
  minAge: 4,
  minutes: 15,
  items: ['Wasser', 'Kuscheltier', 'Tuch'],
  tags: ['gruppe'],
  order: 1030,
  steps: [
    'Das Kuscheltier hat sich das Knie aufgeschürft. Was tun?',
    'Übt die Schritte: Ruhig bleiben, Wunde mit Wasser auswaschen, Pflaster drauf, trösten.',
    'Bei einer Beule: Kühlen mit einem nassen Tuch.',
    'Besprecht, wann man einen Erwachsenen holen muss.',
  ],
  learn: 'Kleine Verletzungen versorgen und Hilfe holen können.',
})
