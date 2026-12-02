import { defineGame } from '../types'

export default defineGame({
  id: 'schoggifondue',
  title: 'Schoggi-Fondue',
  emoji: '🫕',
  category: 'kochen',
  minAge: 4,
  minutes: 30,
  items: ['Obst', 'Teller', 'Töpfe'],
  tags: ['gruppe'],
  seasons: ['winter'],
  order: 300,
  steps: [
    'Schneidet Früchte in Stücke: Bananen, Äpfel, Erdbeeren, Mandarinen.',
    'Das Kind legt sie schön auf Teller.',
    'Schmelzt Schokolade mit etwas Rahm im Topf.',
    'Jeder spiesst ein Stück auf eine Gabel und taucht es ein. Wer sein Stück verliert, muss einen Witz erzählen!',
  ],
  learn: 'Gemeinsames Essen und Früchte schneiden.',
  adultNote:
    'Schneiden und Schmelzen übernimmt ein Erwachsener. Die Schokolade vor dem Eintauchen etwas abkühlen lassen.',
})
