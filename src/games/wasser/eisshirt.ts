import { defineGame } from '../types'

export default defineGame({
  id: 'eisshirt',
  title: 'Eis-T-Shirt',
  emoji: '👕',
  category: 'wasser',
  minAge: 4,
  minutes: 15,
  items: ['Kleider', 'Wasser'],
  tags: ['gruppe'],
  place: 'draussen',
  seasons: ['sommer'],
  order: 320,
  steps: [
    'Macht am Vortag ein altes T-Shirt nass, faltet es und legt es ins Tiefkühlfach.',
    'An einem heissen Tag holt ihr es heraus.',
    'Wer schafft es zuerst, das T-Shirt aufzufalten und anzuziehen?',
    'Erlaubt ist alles: reiben, anhauchen, in die Sonne legen.',
  ],
  learn: 'Abkühlung, Problemlösen und viel Lachen.',
})
