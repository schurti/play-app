import { defineGame } from '../types'

export default defineGame({
  id: 'popupkarte',
  title: 'Pop-up-Karte',
  emoji: '🎁',
  category: 'basteln',
  minAge: 5,
  minutes: 25,
  items: ['Papier', 'Karton', 'Stifte', 'Leim'],
  tags: ['allein', 'leise'],
  order: 420,
  steps: [
    'Faltet ein Blatt in der Mitte. Schneidet von der Faltkante aus zwei kurze, parallele Schlitze.',
    'Klappt den Streifen zwischen den Schlitzen nach innen: Ein kleiner Sockel springt hervor.',
    'Klebt ein ausgeschnittenes Bild auf den Sockel – ein Tier, eine Torte, ein Monster.',
    'Klebt die Karte in eine farbige Hülle. Beim Öffnen springt das Bild heraus!',
  ],
  learn: 'Räumliches Denken, Schneiden und Überraschungen gestalten.',
})
