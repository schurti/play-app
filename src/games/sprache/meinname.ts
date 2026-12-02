import { defineGame } from '../types'

export default defineGame({
  id: 'meinname',
  title: 'Mein Name',
  emoji: '🏷️',
  category: 'sprache',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein', 'leise'],
  order: 400,
  steps: [
    'Erzählt dem Kind, warum ihr seinen Namen ausgewählt habt und was er bedeutet.',
    'Klatscht den Namen in Silben. Mit welchem Laut fängt er an?',
    'Sucht Wörter, die gleich anfangen: Lea – Löwe, Leiter, Lampe.',
    'Malt ein Namens-Bild mit all diesen Dingen.',
  ],
  learn: 'Den eigenen Namen erforschen und Anlaute hören.',
})
