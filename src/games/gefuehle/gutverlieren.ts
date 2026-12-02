import { defineGame } from '../types'

export default defineGame({
  id: 'gutverlieren',
  title: 'Gut verlieren',
  emoji: '🤝',
  category: 'gefuehle',
  minAge: 4,
  minutes: 15,
  items: ['Spielkarten'],
  tags: ['gruppe'],
  order: 430,
  steps: [
    'Spielt kurze Spiele, bei denen man schnell gewinnt oder verliert: Würfeln, Schnick-Schnack-Schnuck.',
    'Übt nach jeder Runde einen Satz für den Verlierer: „Gut gespielt!“ und einen für den Gewinner: „Danke, das war knapp!“',
    'Erwachsene verlieren absichtlich und zeigen, wie man damit umgeht – und auch mal, wie man enttäuscht ist und sich wieder fängt.',
    'Redet darüber: Was hilft, wenn man verloren hat?',
  ],
  learn: 'Mit Enttäuschung umgehen und fair spielen.',
})
