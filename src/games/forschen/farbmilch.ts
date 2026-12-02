import { defineGame } from '../types'

export default defineGame({
  id: 'farbmilch',
  title: 'Explodierende Farben',
  emoji: '🥛',
  category: 'forschen',
  minAge: 3,
  minutes: 10,
  items: ['Teller', 'Spülmittel', 'Wattestäbchen'],
  tags: ['allein'],
  order: 710,
  steps: [
    'Giesst Milch auf einen flachen Teller.',
    'Tropft verschiedene Lebensmittelfarben in die Mitte.',
    'Taucht ein Wattestäbchen in Spülmittel und tupft es in die Milch.',
    'Die Farben schiessen auseinander und wirbeln umher!',
  ],
  learn: 'Fett und Seife reagieren – Farben machen es sichtbar.',
})
