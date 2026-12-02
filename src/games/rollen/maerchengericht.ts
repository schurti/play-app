import { defineGame } from '../types'

export default defineGame({
  id: 'maerchengericht',
  title: 'Märchen-Gericht',
  emoji: '⚖️',
  category: 'rollen',
  minAge: 6,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  order: 440,
  steps: [
    'Stellt eine Märchenfigur vor Gericht: Hat der Wolf Rotkäppchen wirklich etwas Böses getan? War Goldlöckchen eine Einbrecherin?',
    'Verteilt die Rollen: Richterin, Anklage, Verteidigung, Angeklagter, Zeugen.',
    'Jeder bringt seine Argumente. Die Zeugen erzählen, was sie gesehen haben.',
    'Die Richterin entscheidet – und erklärt warum.',
  ],
  learn: 'Argumentieren, zuhören und verschiedene Sichtweisen kennen.',
})
