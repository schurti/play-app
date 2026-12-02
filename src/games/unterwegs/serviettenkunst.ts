import { defineGame } from '../types'

export default defineGame({
  id: 'serviettenkunst',
  title: 'Warten aufs Essen',
  emoji: '🍽️',
  category: 'unterwegs',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe', 'leise'],
  order: 210,
  steps: [
    'Im Restaurant dauert es? Nehmt eine Papierserviette oder einen Zettel.',
    'Spielt Strich um Strich: Abwechselnd macht jeder einen Strich, bis ein Bild entsteht.',
    'Faltet die Serviette zu einem Fächer, einem Hut oder einem Schiff.',
    'Baut mit Zuckerbeuteln einen kleinen Turm – wie hoch wird er?',
  ],
  learn: 'Geduld und Kreativität mit wenig Material.',
})
