import { defineGame } from '../types'

export default defineGame({
  id: 'autowerkstatt',
  title: 'Garage und Tankstelle',
  emoji: '🔧',
  category: 'rollen',
  minAge: 3,
  minutes: 25,
  items: ['Spielzeugauto', 'Karton', 'WC-Rollen'],
  tags: ['allein', 'gruppe'],
  order: 420,
  steps: [
    'Baut aus Schachteln eine Garage mit Hebebühne und eine Tankstelle mit Zapfsäule.',
    'Die Spielzeugautos kommen mit Problemen: Platter Reifen! Kein Benzin! Licht kaputt!',
    'Das Kind ist Mechaniker und repariert mit Werkzeug aus Strohhalmen und Klammern.',
    'Danach wird gewaschen, getankt und bezahlt.',
  ],
  learn: 'Abläufe nachspielen und Probleme lösen.',
})
