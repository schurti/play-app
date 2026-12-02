import { defineGame } from '../types'

export default defineGame({
  id: 'tierklassen',
  title: 'Tier-Klassen',
  emoji: '🐾',
  category: 'lernen',
  minAge: 5,
  minutes: 15,
  items: ['Kuscheltier', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 1050,
  steps: [
    'Malt vier Felder: Säugetiere, Vögel, Fische, Reptilien – oder mehr.',
    'Sammelt Kuscheltiere, Spielfiguren oder Bilder von Tieren.',
    'Das Kind ordnet jedes Tier zu: Hat es Fell, Federn, Schuppen? Legt es Eier?',
    'Knifflig: Wohin gehören der Pinguin, der Wal und die Fledermaus?',
  ],
  learn: 'Tiere nach Merkmalen ordnen.',
})
