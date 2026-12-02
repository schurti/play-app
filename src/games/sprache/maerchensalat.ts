import { defineGame } from '../types'

export default defineGame({
  id: 'maerchensalat',
  title: 'Märchen-Salat',
  emoji: '🐺',
  category: 'sprache',
  minAge: 5,
  minutes: 15,
  items: ['Bücher'],
  tags: ['gruppe', 'leise'],
  order: 470,
  steps: [
    'Wählt Figuren aus verschiedenen Märchen: Rotkäppchen, die drei Schweinchen, Hänsel und Gretel, den Froschkönig.',
    'Ihr beginnt: „Rotkäppchen ging durch den Wald und traf plötzlich … den Froschkönig!“',
    'Das Kind erzählt weiter. Was passiert, wenn sich die Figuren begegnen?',
    'Abwechselnd weitererzählen, bis die Geschichte ein Ende hat.',
  ],
  learn: 'Bekannte Geschichten neu kombinieren und frei erzählen.',
})
