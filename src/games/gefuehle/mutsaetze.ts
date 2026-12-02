import { defineGame } from '../types'

export default defineGame({
  id: 'mutsaetze',
  title: 'Mut-Mach-Sätze',
  emoji: '🦁',
  category: 'gefuehle',
  minAge: 4,
  minutes: 10,
  items: ['Papier', 'Stifte', 'Spiegel'],
  tags: ['allein', 'leise'],
  order: 370,
  steps: [
    'Sammelt zusammen Sätze, die Mut machen: „Ich schaffe das.“ „Fehler sind okay.“ „Ich darf um Hilfe fragen.“',
    'Schreibt sie auf bunte Zettel und klebt sie an den Spiegel.',
    'Jeden Morgen sagt das Kind seinem Spiegelbild einen Satz – mit starker Stimme.',
    'Wenn etwas schwierig ist, erinnert ihr euch an den passenden Satz.',
  ],
  learn: 'Selbstvertrauen und positiver Umgang mit sich selbst.',
})
