import { defineGame } from '../types'

export default defineGame({
  id: 'flaschentaucher',
  title: 'Flaschen-Taucher',
  emoji: '🐙',
  category: 'wasser',
  minAge: 5,
  minutes: 15,
  items: ['PET-Flasche', 'Wasser', 'Strohhalme', 'Klammern'],
  tags: ['allein'],
  order: 260,
  steps: [
    'Biegt einen Strohhalm in der Mitte und klemmt die Enden mit einer Büroklammer zusammen.',
    'Setzt ihn in ein Glas Wasser: Er sollte gerade noch schwimmen.',
    'Steckt ihn in eine randvolle PET-Flasche und schraubt den Deckel zu.',
    'Drückt die Flasche: Der Taucher sinkt. Loslassen: Er steigt.',
  ],
  learn: 'Luftdruck und Auftrieb entdecken.',
})
