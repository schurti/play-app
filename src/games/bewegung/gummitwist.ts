import { defineGame } from '../types'

export default defineGame({
  id: 'gummitwist',
  title: 'Gummitwist',
  emoji: '🦵',
  category: 'bewegung',
  minAge: 5,
  minutes: 20,
  items: ['Gummibänder'],
  tags: ['gruppe'],
  place: 'beides',
  order: 530,
  steps: [
    'Verknotet viele Gummibänder zu einer langen Schlaufe oder nehmt ein Gummitwist-Band.',
    'Zwei Personen stehen im Band, sodass es um ihre Knöchel gespannt ist. Ein Stuhl kann auch helfen.',
    'Die dritte Person hüpft eine Folge: rein, raus, auf das Band, grätschen – und sagt dazu einen Vers.',
    'Geschafft? Das Band wandert höher: Knie, Oberschenkel, Hüfte.',
  ],
  learn: 'Sprungkraft, Rhythmus und Gedächtnis für Abfolgen.',
})
