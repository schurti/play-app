import { defineGame } from '../types'

export default defineGame({
  id: 'halloweltweit',
  title: 'Hallo in aller Welt',
  emoji: '🌍',
  category: 'sprache',
  minAge: 4,
  minutes: 10,
  items: [],
  tags: ['gruppe', 'leise'],
  order: 210,
  steps: [
    'Lernt, wie man in anderen Sprachen Hallo sagt: Bonjour, Buongiorno, Allegra, Hello, Hola, Merhaba.',
    'Kennt ihr Leute, die eine andere Sprache sprechen? Fragt sie nach ihrem Hallo und Danke.',
    'Spielt dann: Ihr sagt ein Hallo, das Kind rät die Sprache oder das Land.',
    'Begrüsst euch den ganzen Tag in einer neuen Sprache.',
  ],
  learn: 'Neugier auf andere Sprachen und Länder.',
  variants: 'Mit den vier Landessprachen der Schweiz anfangen.',
})
