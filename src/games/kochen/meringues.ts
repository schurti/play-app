import { defineGame } from '../types'

export default defineGame({
  id: 'meringues',
  title: 'Meringues schlagen',
  emoji: '☁️',
  category: 'kochen',
  minAge: 5,
  minutes: 120,
  items: ['Ei', 'Schüssel', 'Backpapier'],
  tags: ['gruppe'],
  order: 500,
  steps: [
    'Trennt Eier: Das Eiweiss kommt in eine saubere Schüssel.',
    'Schlagt das Eiweiss mit dem Mixer steif und gebt nach und nach Zucker dazu.',
    'Ist die Masse so fest, dass man die Schüssel umdrehen kann? Probiert es über dem Kopf!',
    'Spritzt kleine Häufchen auf Backpapier und lasst sie bei niedriger Temperatur lange trocknen. Mit Rahm servieren.',
  ],
  learn: 'Wie Eiweiss sich verwandelt und Geduld beim Backen.',
  adultNote: 'Mixer und Backofen bedient ein Erwachsener.',
})
