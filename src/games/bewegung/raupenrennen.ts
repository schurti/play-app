import { defineGame } from '../types'

export default defineGame({
  id: 'raupenrennen',
  title: 'Raupen-Rennen',
  emoji: '🐛',
  category: 'bewegung',
  minAge: 3,
  minutes: 10,
  items: ['Decke'],
  tags: ['gruppe'],
  order: 510,
  steps: [
    'Jedes Kind kriecht in einen Schlafsack oder wickelt sich in eine Decke. Nur der Kopf schaut heraus.',
    'Auf dem Bauch robben sie wie Raupen von einer Wand zur anderen.',
    'Wer zuerst ankommt, verwandelt sich in einen Schmetterling und „fliegt“ zurück.',
    'Auch toll als Staffel.',
  ],
  learn: 'Ganzkörper-Koordination und Kraft im Rumpf.',
})
