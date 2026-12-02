import { defineGame } from '../types'

export default defineGame({
  id: 'wasserwand',
  title: 'Wasser-Bahn an der Wand',
  emoji: '🚿',
  category: 'wasser',
  minAge: 3,
  minutes: 30,
  items: ['PET-Flasche', 'Klebeband', 'Becher', 'Wasser'],
  tags: ['gruppe'],
  place: 'beides',
  seasons: ['sommer'],
  order: 210,
  steps: [
    'Schneidet PET-Flaschen, Rollen und Becher der Länge nach oder quer auf.',
    'Klebt sie mit starkem Klebeband im Zickzack an einen Zaun, eine Wand oder die Badewannen-Fliesen.',
    'Giesst oben Wasser hinein. Fliesst es bis nach unten?',
    'Baut um, bis kein Tropfen mehr danebengeht. Ein Spielzeugboot darf mitfahren.',
  ],
  learn: 'Gefälle, Wasserfluss und Ausprobieren.',
})
