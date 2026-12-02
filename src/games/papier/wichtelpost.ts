import { defineGame } from '../types'

export default defineGame({
  id: 'wichtelpost',
  title: 'Wichtel-Post',
  emoji: '💌',
  category: 'papier',
  minAge: 4,
  minutes: 15,
  items: ['Papier', 'Stifte'],
  tags: ['allein'],
  seasons: ['winter'],
  order: 490,
  steps: [
    'Ein Wichtel ist eingezogen und wohnt hinter einer kleinen gemalten Tür an der Wand.',
    'Das Kind schreibt oder malt ihm einen Brief und legt ihn vor die Tür.',
    'In der Nacht antwortet der Wichtel (ein Erwachsener) mit einem winzigen Brief – mit Fragen oder kleinen Aufgaben.',
    'Wochenlang hin und her schreiben.',
  ],
  learn: 'Lust aufs Schreiben und Lesen wecken.',
})
