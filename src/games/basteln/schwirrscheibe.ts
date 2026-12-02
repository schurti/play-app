import { defineGame } from '../types'

export default defineGame({
  id: 'schwirrscheibe',
  title: 'Schwirr-Scheibe',
  emoji: '🌀',
  category: 'basteln',
  minAge: 5,
  minutes: 15,
  items: ['Karton', 'Schnur', 'Stifte'],
  tags: ['allein'],
  order: 400,
  steps: [
    'Schneidet einen Kreis aus festem Karton, so gross wie ein Untersetzer, und bemalt ihn mit Spiralen oder zwei Farben.',
    'Stecht in die Mitte zwei Löcher nebeneinander.',
    'Fädelt eine lange Schnur durch beide Löcher und verknotet die Enden zu einer Schlaufe.',
    'Haltet die Schlaufe an beiden Enden, schwingt die Scheibe ein paar Mal herum und zieht dann im Takt auseinander und zusammen. Sie surrt und dreht sich!',
  ],
  learn: 'Schwung, Rhythmus und Farben in Bewegung.',
})
