import { defineGame } from '../types'

export default defineGame({
  id: 'apfelringe',
  title: 'Apfel-Ringe trocknen',
  emoji: '🍐',
  category: 'kochen',
  minAge: 4,
  minutes: 30,
  items: ['Obst', 'Schnur'],
  tags: ['allein', 'gruppe'],
  seasons: ['herbst'],
  order: 400,
  steps: [
    'Entfernt das Kerngehäuse von Äpfeln mit einem Ausstecher.',
    'Schneidet die Äpfel in dünne Ringe.',
    'Das Kind fädelt die Ringe auf eine Schnur oder einen Holzstab.',
    'Hängt sie über die Heizung oder trocknet sie im Ofen bei niedriger Temperatur. Wie verändern sie sich?',
  ],
  learn: 'Haltbarmachen von Früchten verstehen.',
  adultNote: 'Ausstechen, Schneiden und den Ofen übernimmt ein Erwachsener.',
})
