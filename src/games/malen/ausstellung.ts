import { defineGame } from '../types'

export default defineGame({
  id: 'ausstellung',
  title: 'Kunst-Ausstellung',
  emoji: '🖼️',
  category: 'malen',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Klebeband', 'Stifte'],
  tags: ['gruppe'],
  order: 530,
  steps: [
    'Sammelt die schönsten Bilder des Kindes.',
    'Gebt jedem Bild einen Titel und hängt sie im Flur auf, mit kleinen Schildern darunter.',
    'Malt Eintrittskarten und ladet die Familie zur Vernissage ein.',
    'Das Kind führt die Gäste herum und erzählt zu jedem Bild.',
  ],
  learn: 'Stolz auf eigene Werke und vor anderen sprechen.',
})
