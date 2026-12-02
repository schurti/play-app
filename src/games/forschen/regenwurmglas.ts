import { defineGame } from '../types'

export default defineGame({
  id: 'regenwurmglas',
  title: 'Regenwurm-Glas',
  emoji: '🪱',
  category: 'forschen',
  minAge: 4,
  minutes: 20,
  items: ['Gläser', 'Wasser', 'Papier'],
  tags: ['gruppe'],
  order: 370,
  steps: [
    'Füllt ein grosses Glas abwechselnd mit Schichten aus heller Erde oder Sand und dunkler Gartenerde.',
    'Legt oben ein paar Blätter und Gemüsereste darauf und befeuchtet alles leicht.',
    'Sammelt nach einem Regen zwei, drei Regenwürmer und setzt sie hinein.',
    'Wickelt das Glas in dunkles Papier. Schaut jeden Tag nach: Was machen die Würmer mit den Schichten? Nach einer Woche zurück in den Garten.',
  ],
  learn: 'Wie Regenwürmer den Boden umgraben.',
})
