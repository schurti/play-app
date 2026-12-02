import { defineGame } from '../types'

export default defineGame({
  id: 'dosenstelzen',
  title: 'Dosen-Stelzen',
  emoji: '🥫',
  category: 'basteln',
  minAge: 3,
  minutes: 20,
  items: ['Verpackungen', 'Schnur'],
  tags: ['allein'],
  order: 380,
  steps: [
    'Nehmt zwei gleich grosse, leere Konservendosen. Ein Erwachsener schlägt oben an zwei Seiten ein Loch.',
    'Fädelt eine lange Schnur durch die Löcher und knotet sie so, dass das Kind sie in den Händen halten kann.',
    'Verziert die Dosen mit Klebeband oder Farbe.',
    'Das Kind stellt sich darauf, zieht die Schnüre straff und stapft los!',
  ],
  learn: 'Gleichgewicht und Koordination mit einem selbst gemachten Spielzeug.',
  adultNote: 'Dosenränder vorher mit Klebeband abkleben.',
})
