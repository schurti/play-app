import { defineGame } from '../types'

export default defineGame({
  id: 'tunnelspiel',
  title: 'Tunnel-Spiel',
  emoji: '🚇',
  category: 'unterwegs',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 270,
  steps: [
    'Im Zug oder Auto: Fährt ihr in einen Tunnel, ruft jeder „Tunnel!“.',
    'Abmachung: Im Tunnel singt ihr ein Lied, haltet den Atem an oder flüstert nur.',
    'Bei Brücken gibt es eine andere Aufgabe: Arme hoch oder Füsse heben.',
    'Wie viele Tunnel und Brücken zählt ihr auf der Reise?',
  ],
  learn: 'Reaktion und Spass auf langen Fahrten.',
})
