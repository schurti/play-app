import { defineGame } from '../types'

export default defineGame({
  id: 'energiedetektiv',
  title: 'Energie-Detektiv',
  emoji: '🔌',
  category: 'haushalt',
  minAge: 5,
  minutes: 20,
  items: ['Papier', 'Stifte'],
  tags: ['gruppe'],
  order: 330,
  steps: [
    'Das Kind geht durch die Wohnung und sucht Energiefresser: brennende Lampen in leeren Zimmern, Geräte im Standby, laufende Wasserhähne.',
    'Für jeden Fund gibt es einen Strich auf der Liste.',
    'Gemeinsam überlegt ihr: Was können wir ausschalten?',
    'Macht eine Woche lang jeden Abend eine Kontrollrunde.',
  ],
  learn: 'Bewusster Umgang mit Strom und Wasser.',
})
