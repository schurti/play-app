import { defineGame } from '../types'

export default defineGame({
  id: 'badekugeln',
  title: 'Sprudel-Badekugeln',
  emoji: '🫧',
  category: 'wasser',
  minAge: 4,
  minutes: 30,
  items: ['Essig & Natron', 'Maisstärke', 'Öl', 'Schüssel'],
  tags: ['allein'],
  seasons: ['winter'],
  order: 300,
  steps: [
    'Mischt in einer Schüssel 4 Löffel Natron, 2 Löffel Zitronensäure und 2 Löffel Maisstärke.',
    'Gebt ein paar Tropfen Öl und wenig Lebensmittelfarbe dazu und knetet mit trockenen Händen.',
    'Drückt die Masse fest in Förmchen oder formt Kugeln. Einen Tag trocknen lassen.',
    'Ab in die Badewanne: Es sprudelt und zischt!',
  ],
  learn: 'Chemische Reaktionen erleben und etwas Eigenes herstellen.',
  adultNote: 'Zitronensäure nicht in die Augen bringen.',
})
