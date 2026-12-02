import { defineGame } from '../types'

export default defineGame({
  id: 'seilziehen',
  title: 'Seilziehen',
  emoji: '🪢',
  category: 'bewegung',
  minAge: 4,
  minutes: 10,
  items: ['Tuch', 'Klebeband'],
  tags: ['gruppe'],
  order: 660,
  steps: [
    'Verknotet zwei grosse Tücher oder nehmt ein dickes Seil.',
    'Klebt in die Mitte eine Linie auf den Boden.',
    'Zwei Teams ziehen auf Kommando. Wer das andere Team über die Linie zieht, gewinnt.',
    'Kinder gegen Erwachsene: Die Erwachsenen ziehen nur mit einer Hand oder im Sitzen.',
  ],
  learn: 'Kraft einsetzen und als Team zusammenarbeiten.',
  adultNote:
    'Nur auf weichem Boden spielen und das Seil nie um die Hand wickeln.',
})
