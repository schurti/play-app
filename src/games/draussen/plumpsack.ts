import { defineGame } from '../types'

export default defineGame({
  id: 'plumpsack',
  title: 'Der Plumpsack geht um',
  emoji: '🧦',
  category: 'draussen',
  minAge: 4,
  minutes: 15,
  items: ['Tuch'],
  tags: ['gruppe'],
  place: 'beides',
  order: 380,
  steps: [
    'Alle sitzen im Kreis und schauen in die Mitte. Ein Kind läuft mit einem geknoteten Tuch aussen herum.',
    'Alle singen: „Dreht euch nicht um, denn der Plumpsack geht um …“',
    'Das Kind lässt das Tuch heimlich hinter jemandem fallen.',
    'Wer es merkt, schnappt das Tuch und jagt das Kind einmal um den Kreis. Wer zuerst auf dem freien Platz sitzt, hat gewonnen.',
  ],
  learn: 'Aufmerksamkeit, Reaktion und Rennen.',
})
