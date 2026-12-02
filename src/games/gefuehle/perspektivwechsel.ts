import { defineGame } from '../types'

export default defineGame({
  id: 'perspektivwechsel',
  title: 'Wie wäre es, wenn …?',
  emoji: '👐',
  category: 'gefuehle',
  minAge: 5,
  minutes: 20,
  items: ['Tuch', 'Socken'],
  tags: ['gruppe'],
  order: 350,
  steps: [
    'Probiert aus, wie der Alltag ohne eine Fähigkeit ist: mit verbundenen Augen ein Glas Wasser einschenken, mit nur einer Hand die Jacke zumachen, mit Socken an den Händen einen Stift aufheben.',
    'Was war schwierig? Wie fühlte es sich an?',
    'Sprecht über Menschen, die das jeden Tag schaffen, und was ihnen hilft.',
    'Überlegt: Wie können wir helfen, ohne bevormundend zu sein?',
  ],
  learn: 'Einfühlungsvermögen und Respekt für Menschen mit Behinderung.',
})
