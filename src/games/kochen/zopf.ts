import { defineGame } from '../types'

export default defineGame({
  id: 'zopf',
  title: 'Sonntags-Zopf flechten',
  emoji: '🍞',
  category: 'kochen',
  minAge: 4,
  minutes: 90,
  items: ['Mehl', 'Salz', 'Schüssel', 'Ei'],
  tags: ['gruppe'],
  order: 200,
  steps: [
    'Knetet zusammen einen Zopfteig aus Mehl, Butter, Milch, Hefe, Salz und etwas Zucker. Lasst ihn eine Stunde aufgehen.',
    'Teilt den Teig und rollt zwei lange Schlangen.',
    'Flechtet sie zu einem Zopf. Für Anfänger geht auch ein Dreier-Zopf wie bei den Haaren.',
    'Mit Ei bestreichen und goldbraun backen.',
  ],
  learn: 'Kneten, Flechten und eine Schweizer Tradition.',
  adultNote: 'Den Backofen bedient ein Erwachsener.',
})
