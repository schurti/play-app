import { defineGame } from '../types'

export default defineGame({
  id: 'regenbogenmachen',
  title: 'Regenbogen machen',
  emoji: '🌈',
  category: 'forschen',
  minAge: 4,
  minutes: 15,
  items: ['Gläser', 'Wasser', 'Spiegel', 'Taschenlampe', 'Papier'],
  tags: ['allein'],
  order: 410,
  steps: [
    'Stellt ein Glas Wasser in die Sonne, nahe an ein Fenster.',
    'Legt ein weisses Blatt Papier davor auf den Boden.',
    'Dreht das Glas, bis ein kleiner Regenbogen auf dem Papier erscheint.',
    'Ohne Sonne: Spiegel schräg in eine Schüssel Wasser stellen und mit der Taschenlampe hineinleuchten.',
  ],
  learn: 'Licht besteht aus vielen Farben.',
})
