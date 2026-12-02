import { defineGame } from '../types'

export default defineGame({
  id: 'federschreiben',
  title: 'Schreiben wie früher',
  emoji: '🪶',
  category: 'papier',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Becher'],
  tags: ['allein', 'leise'],
  order: 460,
  steps: [
    'Kocht starken Tee oder Kaffee und lasst ihn abkühlen – das ist die Tinte.',
    'Schneidet die Spitze einer grossen Feder oder eines Holzstäbchens schräg ab.',
    'Das Kind taucht die Feder ein und schreibt oder malt.',
    'Wie war es, als alle noch so geschrieben haben?',
  ],
  learn: 'Geduldiges Schreiben und Geschichte des Schreibens.',
})
