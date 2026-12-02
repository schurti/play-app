import { defineGame } from '../types'

export default defineGame({
  id: 'kerzenrollen',
  title: 'Bienenwachs-Kerzen',
  emoji: '🕯️',
  category: 'basteln',
  minAge: 4,
  minutes: 20,
  items: [],
  tags: ['allein', 'leise'],
  seasons: ['winter'],
  order: 670,
  steps: [
    'Besorgt Bienenwachsplatten und Dochte im Bastelladen.',
    'Legt den Docht an den Rand einer Platte und rollt sie fest und gerade auf.',
    'Die Wärme der Hände macht das Wachs weich und duftend.',
    'Verziert die Kerzen mit kleinen Formen aus anderen Wachsfarben.',
  ],
  learn: 'Feinmotorik und Duft erleben, ein Geschenk machen.',
  adultNote: 'Kerzen nur unter Aufsicht anzünden.',
})
