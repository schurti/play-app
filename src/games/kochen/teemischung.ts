import { defineGame } from '../types'

export default defineGame({
  id: 'teemischung',
  title: 'Eigener Tee',
  emoji: '🍵',
  category: 'kochen',
  minAge: 4,
  minutes: 15,
  items: ['Gläser', 'Gewürze'],
  tags: ['allein', 'leise'],
  order: 420,
  steps: [
    'Legt getrocknete Kräuter und Früchte bereit: Pfefferminze, Kamille, Apfelstücke, Zimt, Hagebutten.',
    'Das Kind riecht an allem und mischt seine eigene Teemischung.',
    'Füllt sie in ein Glas und malt ein Etikett mit einem Namen.',
    'Brüht eine Tasse auf. Wer errät die Zutaten?',
  ],
  learn: 'Riechen, schmecken und Kräuter kennenlernen.',
  adultNote:
    'Das heisse Wasser giesst ein Erwachsener auf. Vor dem Trinken abkühlen lassen.',
})
