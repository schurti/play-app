import { defineGame } from '../types'

export default defineGame({
  id: 'minikol',
  title: 'Mini-OL',
  emoji: '🗺️',
  category: 'draussen',
  minAge: 6,
  minutes: 45,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 580,
  steps: [
    'Ein Erwachsener zeichnet eine einfache Karte vom Park oder Garten mit Bäumen, Weg und Bänken.',
    'Auf der Karte sind fünf Posten eingezeichnet. Dort hängen Zettel mit einem Buchstaben.',
    'Das Kind sucht mit der Karte alle Posten und schreibt die Buchstaben auf.',
    'Ergeben die Buchstaben ein Lösungswort?',
  ],
  learn: 'Karten lesen und sich orientieren.',
})
