import { defineGame } from '../types'

export default defineGame({
  id: 'anlautkoerbe',
  title: 'Anlaut-Körbe',
  emoji: '🧺',
  category: 'lernen',
  minAge: 4,
  minutes: 15,
  items: ['Eimer', 'Schüssel'],
  tags: ['allein', 'gruppe'],
  order: 780,
  steps: [
    'Stellt zwei Körbe auf. Der eine ist der M-Korb, der andere der S-Korb.',
    'Das Kind sucht in der Wohnung Dinge: Messer, Maus, Mütze kommen in den M-Korb, Socke, Sonne, Schal in den S-Korb.',
    'Sprecht jedes Wort langsam und betont den ersten Laut: „Mmmmmaus“.',
    'Neue Runde mit anderen Lauten.',
  ],
  learn: 'Den Anfangslaut von Wörtern hören.',
  tool: 'letter',
})
