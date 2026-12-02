import { defineGame } from '../types'

export default defineGame({
  id: 'adresselied',
  title: 'Meine Adresse',
  emoji: '🏡',
  category: 'lernen',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 770,
  steps: [
    'Singt die Adresse zu einer bekannten Melodie, zum Beispiel „Alle meine Entchen“.',
    'Strasse, Hausnummer, Ort – und der Vorname eines Elternteils.',
    'Spielt dann „Verloren im Laden“: Das Kuscheltier ist die Verkäuferin und fragt nach dem Namen und der Adresse.',
    'Jeden Tag einmal kurz wiederholen.',
  ],
  learn: 'Wichtige Angaben für den Notfall auswendig wissen.',
})
