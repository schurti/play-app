import { defineGame } from '../types'

export default defineGame({
  id: 'haltestellen',
  title: 'Haltestellen-Profi',
  emoji: '🚏',
  category: 'unterwegs',
  minAge: 5,
  minutes: 20,
  items: [],
  tags: ['allein'],
  order: 290,
  steps: [
    'Im Bus oder Tram liest das Kind die Anzeige oder hört die Ansage.',
    'Es zählt, wie viele Haltestellen es noch bis zum Ziel sind.',
    'Bei der richtigen Haltestelle drückt es den Halteknopf.',
    'Später plant es die Fahrt mit einem Erwachsenen im Fahrplan.',
  ],
  learn: 'Lesen, Zählen und Selbständigkeit im öffentlichen Verkehr.',
})
