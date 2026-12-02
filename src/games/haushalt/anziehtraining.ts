import { defineGame } from '../types'

export default defineGame({
  id: 'anziehtraining',
  title: 'Selber anziehen',
  emoji: '🧥',
  category: 'haushalt',
  minAge: 3,
  minutes: 10,
  items: ['Kleider'],
  tags: ['allein'],
  order: 180,
  steps: [
    'Der Jacken-Trick: Legt die Jacke offen auf den Boden, Innenseite nach oben, Kragen bei den Füssen des Kindes.',
    'Das Kind steckt beide Arme in die Ärmel und schwingt die Jacke über den Kopf – schon ist sie an!',
    'Übt Knöpfe, Druckknöpfe und Reissverschluss an einer Jacke, die auf dem Tisch liegt.',
    'Wer schafft es, sich am Morgen ganz alleine anzuziehen? Ihr stoppt die Zeit.',
  ],
  learn: 'Selbständigkeit und Feinmotorik.',
})
