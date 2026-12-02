import { defineGame } from '../types'

export default defineGame({
  id: 'debatte',
  title: 'Was ist besser?',
  emoji: '🗣️',
  category: 'sprache',
  minAge: 6,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 490,
  steps: [
    'Wählt eine Frage mit zwei Seiten: Sommer oder Winter? Hund oder Katze? Pizza oder Spaghetti?',
    'Jede Person bekommt eine Seite – auch wenn es nicht ihre Meinung ist!',
    'Abwechselnd nennt jeder einen Grund, warum seine Seite besser ist.',
    'Wer hatte die besten Argumente? Ein Zuschauer entscheidet.',
  ],
  learn: 'Argumentieren und verschiedene Standpunkte verstehen.',
})
