import { defineGame } from '../types'

export default defineGame({
  id: 'bibliothek',
  title: 'Bibliothek',
  emoji: '📚',
  category: 'rollen',
  minAge: 4,
  minutes: 25,
  items: ['Bücher', 'Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 310,
  steps: [
    'Stellt alle Kinderbücher in ein Regal und sortiert sie: Tiere, Fahrzeuge, Märchen.',
    'Malt für jedes Familienmitglied einen Bibliotheksausweis.',
    'Das Kind ist der Bibliothekar: Es stempelt die Ausleihe ab und schreibt ein Rückgabedatum auf einen Zettel.',
    'Wer ein Buch zurückbringt, erzählt kurz, worum es ging.',
  ],
  learn: 'Ordnen, Verantwortung und Freude an Büchern.',
})
