import { defineGame } from '../types'

export default defineGame({
  id: 'abklatsch',
  title: 'Abklatsch-Druck',
  emoji: '🖐️',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Klarsichthülle', 'Farbe', 'Pinsel', 'Papier'],
  tags: ['allein'],
  order: 430,
  steps: [
    'Malt mit dem Pinsel eine dicke Farbschicht auf eine Klarsichthülle.',
    'Zeichnet mit dem Finger oder einem Wattestäbchen ein Bild in die Farbe.',
    'Legt ein Blatt Papier darauf, streicht darüber und zieht es ab.',
    'Euer Bild ist jetzt gedruckt – und spiegelverkehrt!',
  ],
  learn: 'Drucktechnik und Spiegelbilder kennenlernen.',
})
