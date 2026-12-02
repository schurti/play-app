import { defineGame } from '../types'

export default defineGame({
  id: 'verkleidungsstaffel',
  title: 'Verkleidungs-Staffel',
  emoji: '🎩',
  category: 'party',
  minAge: 4,
  minutes: 15,
  items: ['Kleider'],
  tags: ['gruppe'],
  occasions: ['fasnacht'],
  order: 240,
  steps: [
    'Stellt für jedes Team einen Koffer oder Sack mit grossen Kleidern bereit: Hut, Jacke, Handschuhe, Stiefel.',
    'Das erste Kind rennt hin, zieht alles an und rennt zurück.',
    'Dort zieht es alles aus und das nächste Kind zieht es an.',
    'Welches Team ist zuerst fertig? Fotos nicht vergessen!',
  ],
  learn: 'Anziehen unter Zeitdruck und Teamgeist.',
})
