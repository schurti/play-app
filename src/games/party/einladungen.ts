import { defineGame } from '../types'

export default defineGame({
  id: 'einladungen',
  title: 'Einladungskarten',
  emoji: '💌',
  category: 'party',
  minAge: 4,
  minutes: 30,
  items: ['Papier', 'Stifte', 'Leim'],
  tags: ['allein'],
  order: 260,
  steps: [
    'Vor dem Fest überlegt das Kind: Wen möchte ich einladen? Was ist das Thema?',
    'Es malt Karten zum Thema: Piraten, Dinos, Weltall.',
    'Ein Erwachsener schreibt Datum, Zeit und Ort dazu – oder das Kind schreibt selbst.',
    'Das Kind verteilt die Einladungen persönlich.',
  ],
  learn: 'Vorfreude, Planen und Gestalten.',
})
