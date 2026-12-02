import { defineGame } from '../types'

export default defineGame({
  id: 'warmhalten',
  title: 'Was hält warm?',
  emoji: '🧤',
  category: 'forschen',
  minAge: 5,
  minutes: 30,
  items: ['Gläser', 'Wasser', 'Socken', 'Alufolie', 'Zeitung'],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 650,
  steps: [
    'Füllt mehrere gleiche Gläser mit warmem Wasser.',
    'Wickelt jedes anders ein: Socke, Alufolie, Zeitung, gar nichts.',
    'Wartet 20 Minuten und fühlt mit dem Finger oder einem Thermometer.',
    'Welches ist am wärmsten geblieben? Was heisst das für eure Winterkleider?',
  ],
  learn: 'Wärme-Isolation verstehen.',
})
