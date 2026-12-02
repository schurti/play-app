import { defineGame } from '../types'

export default defineGame({
  id: 'purzelbaum',
  title: 'Purzelbaum-Schule',
  emoji: '🤸',
  category: 'bewegung',
  minAge: 3,
  minutes: 15,
  items: ['Kissen', 'Decke'],
  tags: ['allein', 'gruppe'],
  order: 550,
  steps: [
    'Legt eine weiche Matte aus Decken und Kissen.',
    'Purzelbaum üben: In die Hocke, Hände auf den Boden, Kinn auf die Brust, rollen!',
    'Wer kann, probiert eine Kerze, eine Rolle rückwärts oder eine Brücke.',
    'Macht eine kleine Vorführung mit Applaus.',
  ],
  learn: 'Körperbeherrschung, Mut und Orientierung im Raum.',
  adultNote:
    'Den Kopf beim Purzelbaum immer einrollen und anfangs am Nacken leicht unterstützen.',
})
