import { defineGame } from '../types'

export default defineGame({
  id: 'tontreppe',
  title: 'Ton-Treppe',
  emoji: '🪜',
  category: 'musik',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe'],
  order: 430,
  steps: [
    'Singt die Tonleiter: Do, Re, Mi, Fa, So, La, Ti, Do.',
    'Steigt dabei Stufe für Stufe eine Treppe hinauf. Jeder Ton eine Stufe.',
    'Dann hinunter. Wer kann mittendrin stehen bleiben und den Ton halten?',
    'Ihr singt einen Ton – auf welcher Stufe muss das Kind stehen?',
  ],
  learn: 'Tonhöhen hören und singen.',
})
