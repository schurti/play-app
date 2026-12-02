import { defineGame } from '../types'

export default defineGame({
  id: 'telefontraining',
  title: 'Telefon-Training',
  emoji: '☎️',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 270,
  steps: [
    'Spielt mit einem ausgeschalteten Handy: Das Telefon klingelt!',
    'Das Kind nimmt ab und sagt, wer es ist: „Hallo, hier ist Lea.“',
    'Ihr seid Grosi, der Briefträger oder ein Drache und stellt Fragen.',
    'Das Kind übt auch, eine Nachricht aufzuschreiben oder auszurichten.',
  ],
  learn: 'Höflich und klar am Telefon sprechen.',
})
