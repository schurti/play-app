import { defineGame } from '../types'

export default defineGame({
  id: 'kartonkueche',
  title: 'Spielküche aus Karton',
  emoji: '🍳',
  category: 'basteln',
  minAge: 4,
  minutes: 60,
  items: ['Karton', 'Stifte', 'Klebeband', 'Verpackungen'],
  tags: ['gruppe'],
  order: 740,
  steps: [
    'Nehmt eine grosse Schachtel als Küchenblock.',
    'Malt Herdplatten oben auf, schneidet eine Ofentür, die auf- und zugeht.',
    'Klebt Flaschendeckel als Drehknöpfe auf und eine Schüssel als Spülbecken.',
    'Kocht danach Fantasie-Menüs mit leeren Verpackungen.',
  ],
  learn: 'Gestalten und anschliessend Rollenspiel.',
  adultNote: 'Die Ofentür schneidet ein Erwachsener mit dem Cutter aus.',
})
