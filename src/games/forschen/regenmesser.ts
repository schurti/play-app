import { defineGame } from '../types'

export default defineGame({
  id: 'regenmesser',
  title: 'Regen-Messer',
  emoji: '☔',
  category: 'forschen',
  minAge: 4,
  minutes: 20,
  items: ['PET-Flasche', 'Klebeband', 'Stifte'],
  tags: ['allein'],
  place: 'beides',
  order: 490,
  steps: [
    'Schneidet eine PET-Flasche etwa im oberen Drittel durch.',
    'Steckt den oberen Teil verkehrt als Trichter in den unteren.',
    'Klebt einen Streifen mit Zentimeter-Strichen aussen auf.',
    'Stellt die Flasche draussen auf und lest jeden Tag ab: Wie viel hat es geregnet? Tragt es in eine Tabelle ein.',
  ],
  learn: 'Wetter messen und Daten sammeln.',
})
