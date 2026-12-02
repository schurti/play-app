import { defineGame } from '../types'

export default defineGame({
  id: 'seifenboot',
  title: 'Seifen-Boot',
  emoji: '⛵',
  category: 'wasser',
  minAge: 4,
  minutes: 15,
  items: ['Karton', 'Spülmittel', 'Wasser', 'Schüssel'],
  tags: ['allein', 'gruppe'],
  order: 240,
  steps: [
    'Schneidet aus dünnem Karton ein kleines Boot mit einer Kerbe hinten.',
    'Setzt es vorsichtig auf Wasser in einer grossen Schüssel oder in der Wanne.',
    'Tropft einen Tropfen Spülmittel in die Kerbe.',
    'Das Boot schiesst davon! Warum? Das Spülmittel zerstört die Haut auf dem Wasser.',
  ],
  learn: 'Oberflächenspannung erleben.',
  variants: 'Für mehrere Fahrten das Wasser wechseln.',
})
