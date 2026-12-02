import { defineGame } from '../types'

export default defineGame({
  id: 'erdbeben',
  title: 'Erdbeben-Test',
  emoji: '🌋',
  category: 'bauen',
  minAge: 5,
  minutes: 20,
  items: ['Bausteine', 'Teller', 'Föhn'],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Jeder baut einen Turm auf einem Tablett oder Teller.',
    'Ein Erwachsener rüttelt das Tablett: zuerst leicht, dann stärker.',
    'Welcher Turm hält am längsten? Was haben die stabilen Türme gemeinsam?',
    'Variante: Stellt den Föhn auf kalt und testet, welcher Bau dem Sturm standhält.',
  ],
  learn: 'Stabilität verstehen und Bauweisen verbessern.',
})
