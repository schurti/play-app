import { defineGame } from '../types'

export default defineGame({
  id: 'vertrauensfall',
  title: 'Vertrauens-Fall',
  emoji: '🫂',
  category: 'gefuehle',
  minAge: 4,
  minutes: 5,
  items: ['Kissen'],
  tags: ['gruppe'],
  order: 320,
  steps: [
    'Das Kind steht mit dem Rücken zu einem Erwachsenen, Arme vor der Brust verschränkt, Körper steif wie ein Brett.',
    'Der Erwachsene steht direkt dahinter mit ausgestreckten Händen.',
    'Das Kind lässt sich nach hinten fallen und wird aufgefangen. Zuerst nur ganz wenig!',
    'Wer will, darf den Abstand langsam vergrössern.',
  ],
  learn: 'Vertrauen erleben und Mut fassen.',
  adultNote:
    'Erwachsene fangen auf, Kinder fangen keine Erwachsenen. Kissen hinlegen.',
})
