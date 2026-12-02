import { defineGame } from '../types'

export default defineGame({
  id: 'dilemma',
  title: 'Was würdest du tun?',
  emoji: '⚖️',
  category: 'gefuehle',
  minAge: 5,
  minutes: 15,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 230,
  steps: [
    'Erzählt eine kleine Situation: „Du findest im Park ein Portemonnaie.“ „Dein Freund hat keinen Znüni dabei.“',
    'Jeder sagt, was er tun würde und warum.',
    'Es gibt oft mehr als eine gute Antwort. Was wären die Folgen?',
    'Das Kind darf auch eine Situation erfinden.',
  ],
  learn: 'Werte, Gerechtigkeit und Folgen von Handlungen bedenken.',
})
