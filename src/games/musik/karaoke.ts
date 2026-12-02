import { defineGame } from '../types'

export default defineGame({
  id: 'karaoke',
  title: 'Familien-Karaoke',
  emoji: '🎤',
  category: 'musik',
  minAge: 4,
  minutes: 20,
  items: ['Handy'],
  tags: ['gruppe'],
  order: 460,
  steps: [
    'Sucht Karaoke-Versionen von Lieblingsliedern.',
    'Ein Kochlöffel oder eine Haarbürste ist das Mikrofon.',
    'Jeder singt ein Lied, die anderen tanzen und klatschen.',
    'Ihr könnt auch Duette singen – Kind und Grosseltern!',
  ],
  learn: 'Singen vor anderen und Mut.',
})
