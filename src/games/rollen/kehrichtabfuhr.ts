import { defineGame } from '../types'

export default defineGame({
  id: 'kehrichtabfuhr',
  title: 'Kehrichtabfuhr',
  emoji: '🚚',
  category: 'rollen',
  minAge: 2,
  minutes: 15,
  items: ['Spielzeugauto', 'Karton', 'Papier'],
  tags: ['allein'],
  order: 470,
  steps: [
    'Zerknüllt Papier zu Abfallsäcken und verteilt sie in der Wohnung.',
    'Das Kind fährt mit einem Spielzeuglastwagen oder einem Karton auf Rädern die Runde.',
    'Es sammelt alle Säcke ein und bringt sie zur „Verbrennungsanlage“ – einem grossen Korb.',
    'Brumm, piep, piep beim Rückwärtsfahren!',
  ],
  learn: 'Abläufe aus der Stadt nachspielen und aufräumen.',
})
