import { defineGame } from '../types'

export default defineGame({
  id: 'schnurbild',
  title: 'Schnur-Zieh-Bild',
  emoji: '🧶',
  category: 'malen',
  minAge: 4,
  minutes: 15,
  items: ['Schnur', 'Farbe', 'Papier', 'Teller'],
  tags: ['allein'],
  order: 310,
  steps: [
    'Giesst etwas Farbe auf einen Teller und taucht eine Schnur hinein. Ein Ende bleibt sauber.',
    'Legt die Schnur in Schlaufen auf eine Hälfte eines gefalteten Blatts. Das saubere Ende schaut heraus.',
    'Klappt das Blatt zu, drückt mit einer Hand darauf und zieht die Schnur langsam heraus.',
    'Aufklappen: Was ist entstanden? Ein Baum, ein Vogel, ein Feuerwerk?',
  ],
  learn: 'Zufallsbilder entdecken und deuten.',
})
