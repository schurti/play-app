import { defineGame } from '../types'

export default defineGame({
  id: 'zmorge',
  title: 'Zmorge für die Familie',
  emoji: '🥐',
  category: 'kochen',
  minAge: 4,
  minutes: 30,
  items: ['Teller', 'Becher', 'Obst', 'Löffel'],
  tags: ['gruppe'],
  order: 350,
  steps: [
    'Das Kind plant ein Frühstück: Was mögen alle? Ein Erwachsener hilft heimlich.',
    'Es deckt den Tisch, schneidet Früchte, stellt Brot, Butter und Konfitüre bereit.',
    'Dazu malt es eine kleine Menükarte.',
    'Dann weckt es die Familie: „Das Zmorge ist bereit!“',
  ],
  learn: 'Planen, Verantwortung und anderen eine Freude machen.',
  adultNote: 'Nur mit einem stumpfen Messer oder Kindermesser.',
})
