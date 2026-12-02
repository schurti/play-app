import { defineGame } from '../types'

export default defineGame({
  id: 'znuenibox',
  title: 'Znüni-Box packen',
  emoji: '🎒',
  category: 'kochen',
  minAge: 3,
  minutes: 15,
  items: ['Obst', 'Teller'],
  tags: ['allein'],
  order: 360,
  steps: [
    'Legt verschiedene gesunde Sachen bereit: Früchte, Gemüse, Brot, Käse, Nüsse.',
    'Das Kind wählt aus jeder Gruppe etwas aus: eine Frucht, ein Gemüse, etwas Sattmachendes.',
    'Es schneidet und packt alles selbst in seine Box.',
    'Am nächsten Tag: Hat das selbst gepackte Znüni besser geschmeckt?',
  ],
  learn: 'Gesunde Auswahl treffen und selbständig werden.',
  adultNote: 'Nur mit einem stumpfen Messer oder Kindermesser.',
})
