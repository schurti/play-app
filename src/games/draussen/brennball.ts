import { defineGame } from '../types'

export default defineGame({
  id: 'brennball',
  title: 'Brennball',
  emoji: '🔥',
  category: 'draussen',
  minAge: 6,
  minutes: 30,
  items: ['Ball', 'Eimer'],
  tags: ['gruppe'],
  order: 660,
  steps: [
    'Zwei Teams: Das eine schlägt oder wirft, das andere fängt.',
    'Der Werfer wirft den Ball weit ins Feld und rennt um vier Male (Jacken, Bäume).',
    'Das Feldteam fängt den Ball und bringt ihn so schnell wie möglich in den Eimer. „Gebrannt!“',
    'Wer beim Ruf zwischen zwei Malen steht, ist draussen. Wer ganz herum kommt, bekommt einen Punkt.',
  ],
  learn: 'Werfen, Rennen und Spielregeln verstehen.',
})
