import { defineGame } from '../types'

export default defineGame({
  id: 'ritterschild',
  title: 'Ritter-Ausrüstung',
  emoji: '⚔️',
  category: 'basteln',
  minAge: 4,
  minutes: 40,
  items: ['Karton', 'Alufolie', 'Farbe', 'Pinsel', 'Klebeband'],
  tags: ['allein'],
  order: 680,
  steps: [
    'Schneidet aus Karton einen Schild und ein Schwert.',
    'Beklebt das Schwert mit Alufolie und bemalt den Schild mit einem eigenen Wappentier.',
    'Klebt auf der Rückseite des Schilds einen Kartongriff fest.',
    'Jetzt seid ihr Ritter! Wer beschützt die Burg?',
  ],
  learn: 'Gestalten, Symbole erfinden und Rollenspiel.',
  adultNote:
    'Abmachen: Mit Kartonschwertern kämpft man nur gegen Schilde, nicht gegen Köpfe.',
})
