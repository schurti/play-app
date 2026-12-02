import { defineGame } from '../types'

export default defineGame({
  id: 'versteckis',
  title: 'Versteckis',
  emoji: '🙈',
  category: 'draussen',
  minAge: 3,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  place: 'beides',
  order: 340,
  steps: [
    'Ein Kind zählt mit geschlossenen Augen an einem Baum oder an der Wand bis 20.',
    'Alle anderen verstecken sich.',
    '„Ich komme!“ – Das Kind sucht. Wer gefunden wird, hilft beim Suchen.',
    'Spannend: Wer zuerst zum Zählort rennt und „Befreit!“ ruft, ist gerettet.',
  ],
  learn: 'Raumgefühl, Geduld und Spannung aushalten.',
  variants:
    'Sardinen: Nur einer versteckt sich, alle suchen. Wer ihn findet, quetscht sich leise mit ins Versteck.',
})
