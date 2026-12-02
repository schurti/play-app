import { defineGame } from '../types'

export default defineGame({
  id: 'sonnenofen',
  title: 'Sonnen-Ofen',
  emoji: '☀️',
  category: 'forschen',
  minAge: 5,
  minutes: 60,
  items: ['Karton', 'Alufolie', 'Klarsichthülle', 'Klebeband'],
  tags: ['gruppe'],
  place: 'beides',
  seasons: ['sommer'],
  order: 420,
  steps: [
    'Schneidet in den Deckel einer Pizzaschachtel eine Klappe und beklebt ihre Innenseite mit Alufolie.',
    'Klebt eine Klarsichthülle über die Öffnung als Fenster.',
    'Legt ein Stück Schokolade auf einem Biscuit hinein.',
    'Stellt die Schachtel in die pralle Sonne und richtet die Klappe so aus, dass sie Licht hineinspiegelt. Wann schmilzt die Schokolade?',
  ],
  learn: 'Sonnenenergie nutzen.',
})
