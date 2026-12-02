import { defineGame } from '../types'

export default defineGame({
  id: 'spaghettiturm',
  title: 'Spaghetti-Turm',
  emoji: '🏗️',
  category: 'bauen',
  minAge: 5,
  minutes: 25,
  items: ['Nudeln'],
  tags: ['gruppe'],
  order: 230,
  steps: [
    'Nehmt ungekochte Spaghetti und Marshmallows oder kleine Knetkugeln als Verbinder.',
    'Baut daraus einen Turm, der von allein stehen bleibt.',
    'Dreiecke halten besser als Vierecke – probiert es aus!',
    'Wessen Turm ist nach fünf Minuten der höchste? Trägt er auch ein Marshmallow ganz oben?',
  ],
  learn: 'Stabile Formen entdecken und Teamarbeit.',
})
