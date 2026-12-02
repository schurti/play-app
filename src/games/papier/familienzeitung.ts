import { defineGame } from '../types'

export default defineGame({
  id: 'familienzeitung',
  title: 'Familien-Zeitung',
  emoji: '📰',
  category: 'papier',
  minAge: 5,
  minutes: 40,
  items: ['Papier', 'Stifte', 'Leim'],
  tags: ['gruppe'],
  order: 540,
  steps: [
    'Das Kind ist Chef-Redaktor. Es fragt alle in der Familie: Was gibt es Neues?',
    'Es malt Bilder zu den Nachrichten und diktiert die Texte.',
    'Dazu gibt es einen Wetterbericht, ein Rätsel und eine Werbung.',
    'Klebt alles auf ein grosses Blatt und verteilt die Zeitung beim Znacht – oder schickt sie den Grosseltern.',
  ],
  learn: 'Informationen sammeln, gestalten und vorstellen.',
})
