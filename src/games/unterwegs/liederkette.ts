import { defineGame } from '../types'

export default defineGame({
  id: 'liederkette',
  title: 'Lieder-Kette',
  emoji: '🎶',
  category: 'unterwegs',
  minAge: 4,
  minutes: 15,
  items: [],
  tags: ['gruppe'],
  order: 200,
  steps: [
    'Eine Person sagt ein Wort, zum Beispiel „Sonne“.',
    'Wer zuerst ein Lied kennt, in dem das Wort vorkommt, singt eine Zeile daraus.',
    'Dann nennt diese Person ein neues Wort.',
    'Kein Lied gefunden? Dann darf man ein neues Lied mit dem Wort erfinden!',
  ],
  learn: 'Lieder erinnern, Wörter heraushören und Singen.',
})
