import { defineGame } from '../types'

export default defineGame({
  id: 'spaghettitest',
  title: 'Spaghetti-Test',
  emoji: '🥢',
  category: 'ruhe',
  minAge: 3,
  minutes: 5,
  items: [],
  tags: ['allein', 'leise'],
  order: 370,
  steps: [
    'Das Kind legt sich hin und macht sich steif wie eine rohe Spaghetti: Arme, Beine, Bauch – alles hart.',
    'Ihr prüft vorsichtig: Ist der Arm ganz steif?',
    'Jetzt kommt die Spaghetti ins heisse Wasser und wird langsam weich: zuerst die Füsse, dann die Beine, der Bauch, die Arme, das Gesicht.',
    'Ihr hebt einen Arm an und lasst ihn sanft fallen: Ist er schön weich gekocht?',
  ],
  learn: 'Anspannung und Entspannung im Körper spüren.',
})
