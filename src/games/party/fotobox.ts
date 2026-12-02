import { defineGame } from '../types'

export default defineGame({
  id: 'fotobox',
  title: 'Party-Fotobox',
  emoji: '📸',
  category: 'party',
  minAge: 4,
  minutes: 30,
  items: ['Karton', 'Papier', 'Stifte', 'Handy'],
  tags: ['gruppe'],
  order: 280,
  steps: [
    'Schneidet aus einem grossen Karton einen Bilderrahmen.',
    'Bastelt Requisiten an Stäben: Schnäuze, Brillen, Kronen, Sprechblasen.',
    'Das Kind ist der Fotograf und macht Fotos von allen Gästen mit Requisiten.',
    'Am Ende des Festes schaut ihr die lustigsten Bilder an.',
  ],
  learn: 'Gestalten, Fotografieren und Erinnerungen schaffen.',
})
