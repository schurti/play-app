import { defineGame } from '../types'

export default defineGame({
  id: 'lichtmalerei',
  title: 'Licht-Malerei',
  emoji: '🔦',
  category: 'malen',
  minAge: 6,
  minutes: 20,
  items: ['Taschenlampe', 'Handy'],
  tags: ['gruppe'],
  order: 400,
  steps: [
    'Macht den Raum ganz dunkel.',
    'Stellt eine Langzeitbelichtungs-App oder den Nachtmodus am Handy ein und legt es ruhig hin.',
    'Während die Aufnahme läuft, malt das Kind mit der Taschenlampe in die Luft: Herz, Stern, Name.',
    'Schaut euch das Foto an – das Licht hat ein Bild hinterlassen!',
  ],
  learn: 'Licht und Bewegung als Malwerkzeug erleben.',
})
