import { defineGame } from '../types'

export default defineGame({
  id: 'rasensprenger',
  title: 'Rasensprenger-Spiele',
  emoji: '💦',
  category: 'wasser',
  minAge: 2,
  minutes: 20,
  items: [],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['sommer'],
  order: 230,
  steps: [
    'Stellt einen Rasensprenger auf oder haltet den Gartenschlauch mit dem Daumen auf.',
    'Hüpft durch den Wasserbogen: zuerst langsam, dann rennend, dann rückwärts.',
    'Spielt Stopptanz im Sprinkler: Wer stehen bleibt, wird nass.',
    'Wer kann durchrennen, ohne nass zu werden?',
  ],
  learn: 'Abkühlung, Mut und Freude an Bewegung.',
})
