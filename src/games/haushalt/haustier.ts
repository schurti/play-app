import { defineGame } from '../types'

export default defineGame({
  id: 'haustier',
  title: 'Tier-Pfleger',
  emoji: '🐹',
  category: 'haushalt',
  minAge: 3,
  minutes: 15,
  items: ['Schüssel', 'Wasser'],
  tags: ['allein'],
  order: 300,
  steps: [
    'Hat eure Familie ein Haustier? Das Kind übernimmt eine feste Aufgabe: Wasser wechseln, füttern, bürsten.',
    'Malt einen Plan mit allen Tierpflege-Aufgaben.',
    'Beobachtet das Tier: Was mag es? Wann schläft es?',
    'Ohne Haustier: Helft bei Nachbarn oder füttert die Vögel im Winter.',
  ],
  learn: 'Fürsorge und Verantwortung für Lebewesen.',
})
