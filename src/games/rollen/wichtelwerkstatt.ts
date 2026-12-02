import { defineGame } from '../types'

export default defineGame({
  id: 'wichtelwerkstatt',
  title: 'Wichtel-Werkstatt',
  emoji: '🎁',
  category: 'rollen',
  minAge: 4,
  minutes: 40,
  items: ['Papier', 'Klebeband', 'Schnur', 'Stifte'],
  tags: ['gruppe'],
  seasons: ['winter'],
  occasions: ['advent'],
  order: 500,
  steps: [
    'Die Kinder sind Wichtel in der Geschenk-Werkstatt.',
    'Sie basteln kleine Geschenke für die Familie: Zeichnungen, Gutscheine, Papiersterne.',
    'Dann wird verpackt: Papier falten, Klebeband, Schleife, Namensschild.',
    'Am Abend werden die Geschenke heimlich verteilt.',
  ],
  learn: 'Schenken, Gestalten und Geheimnisse bewahren.',
})
