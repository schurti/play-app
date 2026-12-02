import { defineGame } from '../types'

export default defineGame({
  id: 'feengarten',
  title: 'Feen-Garten',
  emoji: '🧚',
  category: 'rollen',
  minAge: 4,
  minutes: 30,
  items: ['Becher', 'Teller'],
  tags: ['allein', 'leise'],
  place: 'beides',
  order: 380,
  steps: [
    'Füllt eine flache Schale oder einen Blumentopf mit Erde.',
    'Baut ein winziges Dorf: Moos als Wiese, Steine als Weg, Rinde als Haus, ein Deckel als Teich.',
    'Pflanzt kleine Pflanzen oder steckt Blumen hinein.',
    'Erfindet, welche Feen oder Wichtel hier wohnen. Vielleicht hinterlassen sie nachts eine Nachricht?',
  ],
  learn: 'Gestalten im Kleinen und Fantasie.',
})
